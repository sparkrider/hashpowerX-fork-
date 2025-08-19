(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [620],
  {
    8055: function (e, t) {
      "use strict";
      Symbol.for("react.transitional.element"), Symbol.for("react.portal");
      /**
       * @license React
       * react-is.production.js
       *
       * Copyright (c) Meta Platforms, Inc. and affiliates.
       *
       * This source code is licensed under the MIT license found in the
       * LICENSE file in the root directory of this source tree.
       */ var r = Symbol.for("react.fragment"),
        n = Symbol.for("react.strict_mode"),
        a = Symbol.for("react.profiler");
      Symbol.for("react.provider");
      var i = Symbol.for("react.consumer"),
        o = Symbol.for("react.context"),
        s = Symbol.for("react.forward_ref"),
        l = Symbol.for("react.suspense"),
        c = Symbol.for("react.suspense_list"),
        u = Symbol.for("react.memo"),
        p = Symbol.for("react.lazy"),
        d = Symbol.for("react.offscreen"),
        h = Symbol.for("react.client.reference");
      t.iY = function (e) {
        return (
          "string" == typeof e ||
          "function" == typeof e ||
          e === r ||
          e === a ||
          e === n ||
          e === l ||
          e === c ||
          e === d ||
          ("object" == typeof e &&
            null !== e &&
            (e.$$typeof === p ||
              e.$$typeof === u ||
              e.$$typeof === o ||
              e.$$typeof === i ||
              e.$$typeof === s ||
              e.$$typeof === h ||
              void 0 !== e.getModuleId))
        );
      };
    },
    5202: function (e, t) {
      "use strict";
      /*!
       * content-type
       * Copyright(c) 2015 Douglas Christopher Wilson
       * MIT Licensed
       */ var r =
          /; *([!#$%&'*+.^_`|~0-9A-Za-z-]+) *= *("(?:[\u000b\u0020\u0021\u0023-\u005b\u005d-\u007e\u0080-\u00ff]|\\[\u000b\u0020-\u00ff])*"|[!#$%&'*+.^_`|~0-9A-Za-z-]+) */g,
        n = /\\([\u000b\u0020-\u00ff])/g,
        a = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+\/[!#$%&'*+.^_`|~0-9A-Za-z-]+$/;
      function i(e) {
        (this.parameters = Object.create(null)), (this.type = e);
      }
      t.Q = function (e) {
        if (!e) throw TypeError("argument string is required");
        var t,
          o,
          s,
          l =
            "object" == typeof e
              ? (function (e) {
                  var t;
                  if (
                    ("function" == typeof e.getHeader
                      ? (t = e.getHeader("content-type"))
                      : "object" == typeof e.headers &&
                        (t = e.headers && e.headers["content-type"]),
                    "string" != typeof t)
                  )
                    throw TypeError(
                      "content-type header is missing from object"
                    );
                  return t;
                })(e)
              : e;
        if ("string" != typeof l)
          throw TypeError("argument string is required to be a string");
        var c = l.indexOf(";"),
          u = -1 !== c ? l.slice(0, c).trim() : l.trim();
        if (!a.test(u)) throw TypeError("invalid media type");
        var p = new i(u.toLowerCase());
        if (-1 !== c) {
          for (r.lastIndex = c; (o = r.exec(l)); ) {
            if (o.index !== c) throw TypeError("invalid parameter format");
            (c += o[0].length),
              (t = o[1].toLowerCase()),
              34 === (s = o[2]).charCodeAt(0) &&
                -1 !== (s = s.slice(1, -1)).indexOf("\\") &&
                (s = s.replace(n, "$1")),
              (p.parameters[t] = s);
          }
          if (c !== l.length) throw TypeError("invalid parameter format");
        }
        return p;
      };
    },
    640: function (e, t, r) {
      "use strict";
      var n = r(1742),
        a = { "text/plain": "Text", "text/html": "Url", default: "Text" };
      e.exports = function (e, t) {
        var r,
          i,
          o,
          s,
          l,
          c,
          u,
          p,
          d = !1;
        t || (t = {}), (o = t.debug || !1);
        try {
          if (
            ((l = n()),
            (c = document.createRange()),
            (u = document.getSelection()),
            ((p = document.createElement("span")).textContent = e),
            (p.ariaHidden = "true"),
            (p.style.all = "unset"),
            (p.style.position = "fixed"),
            (p.style.top = 0),
            (p.style.clip = "rect(0, 0, 0, 0)"),
            (p.style.whiteSpace = "pre"),
            (p.style.webkitUserSelect = "text"),
            (p.style.MozUserSelect = "text"),
            (p.style.msUserSelect = "text"),
            (p.style.userSelect = "text"),
            p.addEventListener("copy", function (r) {
              if ((r.stopPropagation(), t.format)) {
                if ((r.preventDefault(), void 0 === r.clipboardData)) {
                  o && console.warn("unable to use e.clipboardData"),
                    o && console.warn("trying IE specific stuff"),
                    window.clipboardData.clearData();
                  var n = a[t.format] || a.default;
                  window.clipboardData.setData(n, e);
                } else
                  r.clipboardData.clearData(),
                    r.clipboardData.setData(t.format, e);
              }
              t.onCopy && (r.preventDefault(), t.onCopy(r.clipboardData));
            }),
            document.body.appendChild(p),
            c.selectNodeContents(p),
            u.addRange(c),
            !document.execCommand("copy"))
          )
            throw Error("copy command was unsuccessful");
          d = !0;
        } catch (n) {
          o && console.error("unable to copy using execCommand: ", n),
            o && console.warn("trying IE specific stuff");
          try {
            window.clipboardData.setData(t.format || "text", e),
              t.onCopy && t.onCopy(window.clipboardData),
              (d = !0);
          } catch (n) {
            o && console.error("unable to copy using clipboardData: ", n),
              o && console.error("falling back to prompt"),
              (r =
                "message" in t
                  ? t.message
                  : "Copy to clipboard: #{key}, Enter"),
              (i =
                (/mac os x/i.test(navigator.userAgent) ? "⌘" : "Ctrl") + "+C"),
              (s = r.replace(/#{\s*key\s*}/g, i)),
              window.prompt(s, e);
          }
        } finally {
          u &&
            ("function" == typeof u.removeRange
              ? u.removeRange(c)
              : u.removeAllRanges()),
            p && document.body.removeChild(p),
            l();
        }
        return d;
      };
    },
    4470: function (e) {
      "use strict";
      var t = Object.prototype.hasOwnProperty,
        r = Object.prototype.toString,
        n = Object.defineProperty,
        a = Object.getOwnPropertyDescriptor,
        i = function (e) {
          return "function" == typeof Array.isArray
            ? Array.isArray(e)
            : "[object Array]" === r.call(e);
        },
        o = function (e) {
          if (!e || "[object Object]" !== r.call(e)) return !1;
          var n,
            a = t.call(e, "constructor"),
            i =
              e.constructor &&
              e.constructor.prototype &&
              t.call(e.constructor.prototype, "isPrototypeOf");
          if (e.constructor && !a && !i) return !1;
          for (n in e);
          return void 0 === n || t.call(e, n);
        },
        s = function (e, t) {
          n && "__proto__" === t.name
            ? n(e, t.name, {
                enumerable: !0,
                configurable: !0,
                value: t.newValue,
                writable: !0,
              })
            : (e[t.name] = t.newValue);
        },
        l = function (e, r) {
          if ("__proto__" === r) {
            if (!t.call(e, r)) return;
            if (a) return a(e, r).value;
          }
          return e[r];
        };
      e.exports = function e() {
        var t,
          r,
          n,
          a,
          c,
          u,
          p = arguments[0],
          d = 1,
          h = arguments.length,
          f = !1;
        for (
          "boolean" == typeof p && ((f = p), (p = arguments[1] || {}), (d = 2)),
            (null == p || ("object" != typeof p && "function" != typeof p)) &&
              (p = {});
          d < h;
          ++d
        )
          if (((t = arguments[d]), null != t))
            for (r in t)
              (n = l(p, r)),
                p !== (a = l(t, r)) &&
                  (f && a && (o(a) || (c = i(a)))
                    ? (c
                        ? ((c = !1), (u = n && i(n) ? n : []))
                        : (u = n && o(n) ? n : {}),
                      s(p, { name: r, newValue: e(f, u, a) }))
                    : void 0 !== a && s(p, { name: r, newValue: a }));
        return p;
      };
    },
    6492: function (e, t, r) {
      var n,
        a,
        i,
        o,
        s,
        l,
        c,
        u,
        p,
        d,
        h,
        f,
        m,
        g,
        E,
        T,
        A,
        b,
        D,
        y,
        _,
        S,
        C,
        k,
        N,
        I,
        v,
        O;
      (e = r.nmd(e)) && e.exports,
        (a = "object" == typeof r.g && r.g).global === a || a.window,
        (i = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g),
        (o = /[\x01-\x7F]/g),
        (s = /[\x01-\t\x0B\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g),
        (l =
          /<\u20D2|=\u20E5|>\u20D2|\u205F\u200A|\u219D\u0338|\u2202\u0338|\u2220\u20D2|\u2229\uFE00|\u222A\uFE00|\u223C\u20D2|\u223D\u0331|\u223E\u0333|\u2242\u0338|\u224B\u0338|\u224D\u20D2|\u224E\u0338|\u224F\u0338|\u2250\u0338|\u2261\u20E5|\u2264\u20D2|\u2265\u20D2|\u2266\u0338|\u2267\u0338|\u2268\uFE00|\u2269\uFE00|\u226A\u0338|\u226A\u20D2|\u226B\u0338|\u226B\u20D2|\u227F\u0338|\u2282\u20D2|\u2283\u20D2|\u228A\uFE00|\u228B\uFE00|\u228F\u0338|\u2290\u0338|\u2293\uFE00|\u2294\uFE00|\u22B4\u20D2|\u22B5\u20D2|\u22D8\u0338|\u22D9\u0338|\u22DA\uFE00|\u22DB\uFE00|\u22F5\u0338|\u22F9\u0338|\u2933\u0338|\u29CF\u0338|\u29D0\u0338|\u2A6D\u0338|\u2A70\u0338|\u2A7D\u0338|\u2A7E\u0338|\u2AA1\u0338|\u2AA2\u0338|\u2AAC\uFE00|\u2AAD\uFE00|\u2AAF\u0338|\u2AB0\u0338|\u2AC5\u0338|\u2AC6\u0338|\u2ACB\uFE00|\u2ACC\uFE00|\u2AFD\u20E5|[\xA0-\u0113\u0116-\u0122\u0124-\u012B\u012E-\u014D\u0150-\u017E\u0192\u01B5\u01F5\u0237\u02C6\u02C7\u02D8-\u02DD\u0311\u0391-\u03A1\u03A3-\u03A9\u03B1-\u03C9\u03D1\u03D2\u03D5\u03D6\u03DC\u03DD\u03F0\u03F1\u03F5\u03F6\u0401-\u040C\u040E-\u044F\u0451-\u045C\u045E\u045F\u2002-\u2005\u2007-\u2010\u2013-\u2016\u2018-\u201A\u201C-\u201E\u2020-\u2022\u2025\u2026\u2030-\u2035\u2039\u203A\u203E\u2041\u2043\u2044\u204F\u2057\u205F-\u2063\u20AC\u20DB\u20DC\u2102\u2105\u210A-\u2113\u2115-\u211E\u2122\u2124\u2127-\u2129\u212C\u212D\u212F-\u2131\u2133-\u2138\u2145-\u2148\u2153-\u215E\u2190-\u219B\u219D-\u21A7\u21A9-\u21AE\u21B0-\u21B3\u21B5-\u21B7\u21BA-\u21DB\u21DD\u21E4\u21E5\u21F5\u21FD-\u2205\u2207-\u2209\u220B\u220C\u220F-\u2214\u2216-\u2218\u221A\u221D-\u2238\u223A-\u2257\u2259\u225A\u225C\u225F-\u2262\u2264-\u228B\u228D-\u229B\u229D-\u22A5\u22A7-\u22B0\u22B2-\u22BB\u22BD-\u22DB\u22DE-\u22E3\u22E6-\u22F7\u22F9-\u22FE\u2305\u2306\u2308-\u2310\u2312\u2313\u2315\u2316\u231C-\u231F\u2322\u2323\u232D\u232E\u2336\u233D\u233F\u237C\u23B0\u23B1\u23B4-\u23B6\u23DC-\u23DF\u23E2\u23E7\u2423\u24C8\u2500\u2502\u250C\u2510\u2514\u2518\u251C\u2524\u252C\u2534\u253C\u2550-\u256C\u2580\u2584\u2588\u2591-\u2593\u25A1\u25AA\u25AB\u25AD\u25AE\u25B1\u25B3-\u25B5\u25B8\u25B9\u25BD-\u25BF\u25C2\u25C3\u25CA\u25CB\u25EC\u25EF\u25F8-\u25FC\u2605\u2606\u260E\u2640\u2642\u2660\u2663\u2665\u2666\u266A\u266D-\u266F\u2713\u2717\u2720\u2736\u2758\u2772\u2773\u27C8\u27C9\u27E6-\u27ED\u27F5-\u27FA\u27FC\u27FF\u2902-\u2905\u290C-\u2913\u2916\u2919-\u2920\u2923-\u292A\u2933\u2935-\u2939\u293C\u293D\u2945\u2948-\u294B\u294E-\u2976\u2978\u2979\u297B-\u297F\u2985\u2986\u298B-\u2996\u299A\u299C\u299D\u29A4-\u29B7\u29B9\u29BB\u29BC\u29BE-\u29C5\u29C9\u29CD-\u29D0\u29DC-\u29DE\u29E3-\u29E5\u29EB\u29F4\u29F6\u2A00-\u2A02\u2A04\u2A06\u2A0C\u2A0D\u2A10-\u2A17\u2A22-\u2A27\u2A29\u2A2A\u2A2D-\u2A31\u2A33-\u2A3C\u2A3F\u2A40\u2A42-\u2A4D\u2A50\u2A53-\u2A58\u2A5A-\u2A5D\u2A5F\u2A66\u2A6A\u2A6D-\u2A75\u2A77-\u2A9A\u2A9D-\u2AA2\u2AA4-\u2AB0\u2AB3-\u2AC8\u2ACB\u2ACC\u2ACF-\u2ADB\u2AE4\u2AE6-\u2AE9\u2AEB-\u2AF3\u2AFD\uFB00-\uFB04]|\uD835[\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDCCF\uDD04\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDD6B]/g),
        (c = {
          "\xad": "shy",
          "‌": "zwnj",
          "‍": "zwj",
          "‎": "lrm",
          "⁣": "ic",
          "⁢": "it",
          "⁡": "af",
          "‏": "rlm",
          "​": "ZeroWidthSpace",
          "⁠": "NoBreak",
          "̑": "DownBreve",
          "⃛": "tdot",
          "⃜": "DotDot",
          "	": "Tab",
          "\n": "NewLine",
          " ": "puncsp",
          " ": "MediumSpace",
          " ": "thinsp",
          " ": "hairsp",
          " ": "emsp13",
          " ": "ensp",
          " ": "emsp14",
          " ": "emsp",
          " ": "numsp",
          "\xa0": "nbsp",
          "  ": "ThickSpace",
          "‾": "oline",
          _: "lowbar",
          "‐": "dash",
          "–": "ndash",
          "—": "mdash",
          "―": "horbar",
          ",": "comma",
          ";": "semi",
          "⁏": "bsemi",
          ":": "colon",
          "⩴": "Colone",
          "!": "excl",
          "\xa1": "iexcl",
          "?": "quest",
          "\xbf": "iquest",
          ".": "period",
          "‥": "nldr",
          "…": "mldr",
          "\xb7": "middot",
          "'": "apos",
          "‘": "lsquo",
          "’": "rsquo",
          "‚": "sbquo",
          "‹": "lsaquo",
          "›": "rsaquo",
          '"': "quot",
          "“": "ldquo",
          "”": "rdquo",
          "„": "bdquo",
          "\xab": "laquo",
          "\xbb": "raquo",
          "(": "lpar",
          ")": "rpar",
          "[": "lsqb",
          "]": "rsqb",
          "{": "lcub",
          "}": "rcub",
          "⌈": "lceil",
          "⌉": "rceil",
          "⌊": "lfloor",
          "⌋": "rfloor",
          "⦅": "lopar",
          "⦆": "ropar",
          "⦋": "lbrke",
          "⦌": "rbrke",
          "⦍": "lbrkslu",
          "⦎": "rbrksld",
          "⦏": "lbrksld",
          "⦐": "rbrkslu",
          "⦑": "langd",
          "⦒": "rangd",
          "⦓": "lparlt",
          "⦔": "rpargt",
          "⦕": "gtlPar",
          "⦖": "ltrPar",
          "⟦": "lobrk",
          "⟧": "robrk",
          "⟨": "lang",
          "⟩": "rang",
          "⟪": "Lang",
          "⟫": "Rang",
          "⟬": "loang",
          "⟭": "roang",
          "❲": "lbbrk",
          "❳": "rbbrk",
          "‖": "Vert",
          "\xa7": "sect",
          "\xb6": "para",
          "@": "commat",
          "*": "ast",
          "/": "sol",
          undefined: null,
          "&": "amp",
          "#": "num",
          "%": "percnt",
          "‰": "permil",
          "‱": "pertenk",
          "†": "dagger",
          "‡": "Dagger",
          "•": "bull",
          "⁃": "hybull",
          "′": "prime",
          "″": "Prime",
          "‴": "tprime",
          "⁗": "qprime",
          "‵": "bprime",
          "⁁": "caret",
          "`": "grave",
          "\xb4": "acute",
          "˜": "tilde",
          "^": "Hat",
          "\xaf": "macr",
          "˘": "breve",
          "˙": "dot",
          "\xa8": "die",
          "˚": "ring",
          "˝": "dblac",
          "\xb8": "cedil",
          "˛": "ogon",
          ˆ: "circ",
          ˇ: "caron",
          "\xb0": "deg",
          "\xa9": "copy",
          "\xae": "reg",
          "℗": "copysr",
          ℘: "wp",
          "℞": "rx",
          "℧": "mho",
          "℩": "iiota",
          "←": "larr",
          "↚": "nlarr",
          "→": "rarr",
          "↛": "nrarr",
          "↑": "uarr",
          "↓": "darr",
          "↔": "harr",
          "↮": "nharr",
          "↕": "varr",
          "↖": "nwarr",
          "↗": "nearr",
          "↘": "searr",
          "↙": "swarr",
          "↝": "rarrw",
          "↝̸": "nrarrw",
          "↞": "Larr",
          "↟": "Uarr",
          "↠": "Rarr",
          "↡": "Darr",
          "↢": "larrtl",
          "↣": "rarrtl",
          "↤": "mapstoleft",
          "↥": "mapstoup",
          "↦": "map",
          "↧": "mapstodown",
          "↩": "larrhk",
          "↪": "rarrhk",
          "↫": "larrlp",
          "↬": "rarrlp",
          "↭": "harrw",
          "↰": "lsh",
          "↱": "rsh",
          "↲": "ldsh",
          "↳": "rdsh",
          "↵": "crarr",
          "↶": "cularr",
          "↷": "curarr",
          "↺": "olarr",
          "↻": "orarr",
          "↼": "lharu",
          "↽": "lhard",
          "↾": "uharr",
          "↿": "uharl",
          "⇀": "rharu",
          "⇁": "rhard",
          "⇂": "dharr",
          "⇃": "dharl",
          "⇄": "rlarr",
          "⇅": "udarr",
          "⇆": "lrarr",
          "⇇": "llarr",
          "⇈": "uuarr",
          "⇉": "rrarr",
          "⇊": "ddarr",
          "⇋": "lrhar",
          "⇌": "rlhar",
          "⇐": "lArr",
          "⇍": "nlArr",
          "⇑": "uArr",
          "⇒": "rArr",
          "⇏": "nrArr",
          "⇓": "dArr",
          "⇔": "iff",
          "⇎": "nhArr",
          "⇕": "vArr",
          "⇖": "nwArr",
          "⇗": "neArr",
          "⇘": "seArr",
          "⇙": "swArr",
          "⇚": "lAarr",
          "⇛": "rAarr",
          "⇝": "zigrarr",
          "⇤": "larrb",
          "⇥": "rarrb",
          "⇵": "duarr",
          "⇽": "loarr",
          "⇾": "roarr",
          "⇿": "hoarr",
          "∀": "forall",
          "∁": "comp",
          "∂": "part",
          "∂̸": "npart",
          "∃": "exist",
          "∄": "nexist",
          "∅": "empty",
          "∇": "Del",
          "∈": "in",
          "∉": "notin",
          "∋": "ni",
          "∌": "notni",
          "϶": "bepsi",
          "∏": "prod",
          "∐": "coprod",
          "∑": "sum",
          "+": "plus",
          "\xb1": "pm",
          "\xf7": "div",
          "\xd7": "times",
          "<": "lt",
          "≮": "nlt",
          "<⃒": "nvlt",
          "=": "equals",
          "≠": "ne",
          "=⃥": "bne",
          "⩵": "Equal",
          ">": "gt",
          "≯": "ngt",
          ">⃒": "nvgt",
          "\xac": "not",
          "|": "vert",
          "\xa6": "brvbar",
          "−": "minus",
          "∓": "mp",
          "∔": "plusdo",
          "⁄": "frasl",
          "∖": "setmn",
          "∗": "lowast",
          "∘": "compfn",
          "√": "Sqrt",
          "∝": "prop",
          "∞": "infin",
          "∟": "angrt",
          "∠": "ang",
          "∠⃒": "nang",
          "∡": "angmsd",
          "∢": "angsph",
          "∣": "mid",
          "∤": "nmid",
          "∥": "par",
          "∦": "npar",
          "∧": "and",
          "∨": "or",
          "∩": "cap",
          "∩︀": "caps",
          "∪": "cup",
          "∪︀": "cups",
          "∫": "int",
          "∬": "Int",
          "∭": "tint",
          "⨌": "qint",
          "∮": "oint",
          "∯": "Conint",
          "∰": "Cconint",
          "∱": "cwint",
          "∲": "cwconint",
          "∳": "awconint",
          "∴": "there4",
          "∵": "becaus",
          "∶": "ratio",
          "∷": "Colon",
          "∸": "minusd",
          "∺": "mDDot",
          "∻": "homtht",
          "∼": "sim",
          "≁": "nsim",
          "∼⃒": "nvsim",
          "∽": "bsim",
          "∽̱": "race",
          "∾": "ac",
          "∾̳": "acE",
          "∿": "acd",
          "≀": "wr",
          "≂": "esim",
          "≂̸": "nesim",
          "≃": "sime",
          "≄": "nsime",
          "≅": "cong",
          "≇": "ncong",
          "≆": "simne",
          "≈": "ap",
          "≉": "nap",
          "≊": "ape",
          "≋": "apid",
          "≋̸": "napid",
          "≌": "bcong",
          "≍": "CupCap",
          "≭": "NotCupCap",
          "≍⃒": "nvap",
          "≎": "bump",
          "≎̸": "nbump",
          "≏": "bumpe",
          "≏̸": "nbumpe",
          "≐": "doteq",
          "≐̸": "nedot",
          "≑": "eDot",
          "≒": "efDot",
          "≓": "erDot",
          "≔": "colone",
          "≕": "ecolon",
          "≖": "ecir",
          "≗": "cire",
          "≙": "wedgeq",
          "≚": "veeeq",
          "≜": "trie",
          "≟": "equest",
          "≡": "equiv",
          "≢": "nequiv",
          "≡⃥": "bnequiv",
          "≤": "le",
          "≰": "nle",
          "≤⃒": "nvle",
          "≥": "ge",
          "≱": "nge",
          "≥⃒": "nvge",
          "≦": "lE",
          "≦̸": "nlE",
          "≧": "gE",
          "≧̸": "ngE",
          "≨︀": "lvnE",
          "≨": "lnE",
          "≩": "gnE",
          "≩︀": "gvnE",
          "≪": "ll",
          "≪̸": "nLtv",
          "≪⃒": "nLt",
          "≫": "gg",
          "≫̸": "nGtv",
          "≫⃒": "nGt",
          "≬": "twixt",
          "≲": "lsim",
          "≴": "nlsim",
          "≳": "gsim",
          "≵": "ngsim",
          "≶": "lg",
          "≸": "ntlg",
          "≷": "gl",
          "≹": "ntgl",
          "≺": "pr",
          "⊀": "npr",
          "≻": "sc",
          "⊁": "nsc",
          "≼": "prcue",
          "⋠": "nprcue",
          "≽": "sccue",
          "⋡": "nsccue",
          "≾": "prsim",
          "≿": "scsim",
          "≿̸": "NotSucceedsTilde",
          "⊂": "sub",
          "⊄": "nsub",
          "⊂⃒": "vnsub",
          "⊃": "sup",
          "⊅": "nsup",
          "⊃⃒": "vnsup",
          "⊆": "sube",
          "⊈": "nsube",
          "⊇": "supe",
          "⊉": "nsupe",
          "⊊︀": "vsubne",
          "⊊": "subne",
          "⊋︀": "vsupne",
          "⊋": "supne",
          "⊍": "cupdot",
          "⊎": "uplus",
          "⊏": "sqsub",
          "⊏̸": "NotSquareSubset",
          "⊐": "sqsup",
          "⊐̸": "NotSquareSuperset",
          "⊑": "sqsube",
          "⋢": "nsqsube",
          "⊒": "sqsupe",
          "⋣": "nsqsupe",
          "⊓": "sqcap",
          "⊓︀": "sqcaps",
          "⊔": "sqcup",
          "⊔︀": "sqcups",
          "⊕": "oplus",
          "⊖": "ominus",
          "⊗": "otimes",
          "⊘": "osol",
          "⊙": "odot",
          "⊚": "ocir",
          "⊛": "oast",
          "⊝": "odash",
          "⊞": "plusb",
          "⊟": "minusb",
          "⊠": "timesb",
          "⊡": "sdotb",
          "⊢": "vdash",
          "⊬": "nvdash",
          "⊣": "dashv",
          "⊤": "top",
          "⊥": "bot",
          "⊧": "models",
          "⊨": "vDash",
          "⊭": "nvDash",
          "⊩": "Vdash",
          "⊮": "nVdash",
          "⊪": "Vvdash",
          "⊫": "VDash",
          "⊯": "nVDash",
          "⊰": "prurel",
          "⊲": "vltri",
          "⋪": "nltri",
          "⊳": "vrtri",
          "⋫": "nrtri",
          "⊴": "ltrie",
          "⋬": "nltrie",
          "⊴⃒": "nvltrie",
          "⊵": "rtrie",
          "⋭": "nrtrie",
          "⊵⃒": "nvrtrie",
          "⊶": "origof",
          "⊷": "imof",
          "⊸": "mumap",
          "⊹": "hercon",
          "⊺": "intcal",
          "⊻": "veebar",
          "⊽": "barvee",
          "⊾": "angrtvb",
          "⊿": "lrtri",
          "⋀": "Wedge",
          "⋁": "Vee",
          "⋂": "xcap",
          "⋃": "xcup",
          "⋄": "diam",
          "⋅": "sdot",
          "⋆": "Star",
          "⋇": "divonx",
          "⋈": "bowtie",
          "⋉": "ltimes",
          "⋊": "rtimes",
          "⋋": "lthree",
          "⋌": "rthree",
          "⋍": "bsime",
          "⋎": "cuvee",
          "⋏": "cuwed",
          "⋐": "Sub",
          "⋑": "Sup",
          "⋒": "Cap",
          "⋓": "Cup",
          "⋔": "fork",
          "⋕": "epar",
          "⋖": "ltdot",
          "⋗": "gtdot",
          "⋘": "Ll",
          "⋘̸": "nLl",
          "⋙": "Gg",
          "⋙̸": "nGg",
          "⋚︀": "lesg",
          "⋚": "leg",
          "⋛": "gel",
          "⋛︀": "gesl",
          "⋞": "cuepr",
          "⋟": "cuesc",
          "⋦": "lnsim",
          "⋧": "gnsim",
          "⋨": "prnsim",
          "⋩": "scnsim",
          "⋮": "vellip",
          "⋯": "ctdot",
          "⋰": "utdot",
          "⋱": "dtdot",
          "⋲": "disin",
          "⋳": "isinsv",
          "⋴": "isins",
          "⋵": "isindot",
          "⋵̸": "notindot",
          "⋶": "notinvc",
          "⋷": "notinvb",
          "⋹": "isinE",
          "⋹̸": "notinE",
          "⋺": "nisd",
          "⋻": "xnis",
          "⋼": "nis",
          "⋽": "notnivc",
          "⋾": "notnivb",
          "⌅": "barwed",
          "⌆": "Barwed",
          "⌌": "drcrop",
          "⌍": "dlcrop",
          "⌎": "urcrop",
          "⌏": "ulcrop",
          "⌐": "bnot",
          "⌒": "profline",
          "⌓": "profsurf",
          "⌕": "telrec",
          "⌖": "target",
          "⌜": "ulcorn",
          "⌝": "urcorn",
          "⌞": "dlcorn",
          "⌟": "drcorn",
          "⌢": "frown",
          "⌣": "smile",
          "⌭": "cylcty",
          "⌮": "profalar",
          "⌶": "topbot",
          "⌽": "ovbar",
          "⌿": "solbar",
          "⍼": "angzarr",
          "⎰": "lmoust",
          "⎱": "rmoust",
          "⎴": "tbrk",
          "⎵": "bbrk",
          "⎶": "bbrktbrk",
          "⏜": "OverParenthesis",
          "⏝": "UnderParenthesis",
          "⏞": "OverBrace",
          "⏟": "UnderBrace",
          "⏢": "trpezium",
          "⏧": "elinters",
          "␣": "blank",
          "─": "boxh",
          "│": "boxv",
          "┌": "boxdr",
          "┐": "boxdl",
          "└": "boxur",
          "┘": "boxul",
          "├": "boxvr",
          "┤": "boxvl",
          "┬": "boxhd",
          "┴": "boxhu",
          "┼": "boxvh",
          "═": "boxH",
          "║": "boxV",
          "╒": "boxdR",
          "╓": "boxDr",
          "╔": "boxDR",
          "╕": "boxdL",
          "╖": "boxDl",
          "╗": "boxDL",
          "╘": "boxuR",
          "╙": "boxUr",
          "╚": "boxUR",
          "╛": "boxuL",
          "╜": "boxUl",
          "╝": "boxUL",
          "╞": "boxvR",
          "╟": "boxVr",
          "╠": "boxVR",
          "╡": "boxvL",
          "╢": "boxVl",
          "╣": "boxVL",
          "╤": "boxHd",
          "╥": "boxhD",
          "╦": "boxHD",
          "╧": "boxHu",
          "╨": "boxhU",
          "╩": "boxHU",
          "╪": "boxvH",
          "╫": "boxVh",
          "╬": "boxVH",
          "▀": "uhblk",
          "▄": "lhblk",
          "█": "block",
          "░": "blk14",
          "▒": "blk12",
          "▓": "blk34",
          "□": "squ",
          "▪": "squf",
          "▫": "EmptyVerySmallSquare",
          "▭": "rect",
          "▮": "marker",
          "▱": "fltns",
          "△": "xutri",
          "▴": "utrif",
          "▵": "utri",
          "▸": "rtrif",
          "▹": "rtri",
          "▽": "xdtri",
          "▾": "dtrif",
          "▿": "dtri",
          "◂": "ltrif",
          "◃": "ltri",
          "◊": "loz",
          "○": "cir",
          "◬": "tridot",
          "◯": "xcirc",
          "◸": "ultri",
          "◹": "urtri",
          "◺": "lltri",
          "◻": "EmptySmallSquare",
          "◼": "FilledSmallSquare",
          "★": "starf",
          "☆": "star",
          "☎": "phone",
          "♀": "female",
          "♂": "male",
          "♠": "spades",
          "♣": "clubs",
          "♥": "hearts",
          "♦": "diams",
          "♪": "sung",
          "✓": "check",
          "✗": "cross",
          "✠": "malt",
          "✶": "sext",
          "❘": "VerticalSeparator",
          "⟈": "bsolhsub",
          "⟉": "suphsol",
          "⟵": "xlarr",
          "⟶": "xrarr",
          "⟷": "xharr",
          "⟸": "xlArr",
          "⟹": "xrArr",
          "⟺": "xhArr",
          "⟼": "xmap",
          "⟿": "dzigrarr",
          "⤂": "nvlArr",
          "⤃": "nvrArr",
          "⤄": "nvHarr",
          "⤅": "Map",
          "⤌": "lbarr",
          "⤍": "rbarr",
          "⤎": "lBarr",
          "⤏": "rBarr",
          "⤐": "RBarr",
          "⤑": "DDotrahd",
          "⤒": "UpArrowBar",
          "⤓": "DownArrowBar",
          "⤖": "Rarrtl",
          "⤙": "latail",
          "⤚": "ratail",
          "⤛": "lAtail",
          "⤜": "rAtail",
          "⤝": "larrfs",
          "⤞": "rarrfs",
          "⤟": "larrbfs",
          "⤠": "rarrbfs",
          "⤣": "nwarhk",
          "⤤": "nearhk",
          "⤥": "searhk",
          "⤦": "swarhk",
          "⤧": "nwnear",
          "⤨": "toea",
          "⤩": "tosa",
          "⤪": "swnwar",
          "⤳": "rarrc",
          "⤳̸": "nrarrc",
          "⤵": "cudarrr",
          "⤶": "ldca",
          "⤷": "rdca",
          "⤸": "cudarrl",
          "⤹": "larrpl",
          "⤼": "curarrm",
          "⤽": "cularrp",
          "⥅": "rarrpl",
          "⥈": "harrcir",
          "⥉": "Uarrocir",
          "⥊": "lurdshar",
          "⥋": "ldrushar",
          "⥎": "LeftRightVector",
          "⥏": "RightUpDownVector",
          "⥐": "DownLeftRightVector",
          "⥑": "LeftUpDownVector",
          "⥒": "LeftVectorBar",
          "⥓": "RightVectorBar",
          "⥔": "RightUpVectorBar",
          "⥕": "RightDownVectorBar",
          "⥖": "DownLeftVectorBar",
          "⥗": "DownRightVectorBar",
          "⥘": "LeftUpVectorBar",
          "⥙": "LeftDownVectorBar",
          "⥚": "LeftTeeVector",
          "⥛": "RightTeeVector",
          "⥜": "RightUpTeeVector",
          "⥝": "RightDownTeeVector",
          "⥞": "DownLeftTeeVector",
          "⥟": "DownRightTeeVector",
          "⥠": "LeftUpTeeVector",
          "⥡": "LeftDownTeeVector",
          "⥢": "lHar",
          "⥣": "uHar",
          "⥤": "rHar",
          "⥥": "dHar",
          "⥦": "luruhar",
          "⥧": "ldrdhar",
          "⥨": "ruluhar",
          "⥩": "rdldhar",
          "⥪": "lharul",
          "⥫": "llhard",
          "⥬": "rharul",
          "⥭": "lrhard",
          "⥮": "udhar",
          "⥯": "duhar",
          "⥰": "RoundImplies",
          "⥱": "erarr",
          "⥲": "simrarr",
          "⥳": "larrsim",
          "⥴": "rarrsim",
          "⥵": "rarrap",
          "⥶": "ltlarr",
          "⥸": "gtrarr",
          "⥹": "subrarr",
          "⥻": "suplarr",
          "⥼": "lfisht",
          "⥽": "rfisht",
          "⥾": "ufisht",
          "⥿": "dfisht",
          "⦚": "vzigzag",
          "⦜": "vangrt",
          "⦝": "angrtvbd",
          "⦤": "ange",
          "⦥": "range",
          "⦦": "dwangle",
          "⦧": "uwangle",
          "⦨": "angmsdaa",
          "⦩": "angmsdab",
          "⦪": "angmsdac",
          "⦫": "angmsdad",
          "⦬": "angmsdae",
          "⦭": "angmsdaf",
          "⦮": "angmsdag",
          "⦯": "angmsdah",
          "⦰": "bemptyv",
          "⦱": "demptyv",
          "⦲": "cemptyv",
          "⦳": "raemptyv",
          "⦴": "laemptyv",
          "⦵": "ohbar",
          "⦶": "omid",
          "⦷": "opar",
          "⦹": "operp",
          "⦻": "olcross",
          "⦼": "odsold",
          "⦾": "olcir",
          "⦿": "ofcir",
          "⧀": "olt",
          "⧁": "ogt",
          "⧂": "cirscir",
          "⧃": "cirE",
          "⧄": "solb",
          "⧅": "bsolb",
          "⧉": "boxbox",
          "⧍": "trisb",
          "⧎": "rtriltri",
          "⧏": "LeftTriangleBar",
          "⧏̸": "NotLeftTriangleBar",
          "⧐": "RightTriangleBar",
          "⧐̸": "NotRightTriangleBar",
          "⧜": "iinfin",
          "⧝": "infintie",
          "⧞": "nvinfin",
          "⧣": "eparsl",
          "⧤": "smeparsl",
          "⧥": "eqvparsl",
          "⧫": "lozf",
          "⧴": "RuleDelayed",
          "⧶": "dsol",
          "⨀": "xodot",
          "⨁": "xoplus",
          "⨂": "xotime",
          "⨄": "xuplus",
          "⨆": "xsqcup",
          "⨍": "fpartint",
          "⨐": "cirfnint",
          "⨑": "awint",
          "⨒": "rppolint",
          "⨓": "scpolint",
          "⨔": "npolint",
          "⨕": "pointint",
          "⨖": "quatint",
          "⨗": "intlarhk",
          "⨢": "pluscir",
          "⨣": "plusacir",
          "⨤": "simplus",
          "⨥": "plusdu",
          "⨦": "plussim",
          "⨧": "plustwo",
          "⨩": "mcomma",
          "⨪": "minusdu",
          "⨭": "loplus",
          "⨮": "roplus",
          "⨯": "Cross",
          "⨰": "timesd",
          "⨱": "timesbar",
          "⨳": "smashp",
          "⨴": "lotimes",
          "⨵": "rotimes",
          "⨶": "otimesas",
          "⨷": "Otimes",
          "⨸": "odiv",
          "⨹": "triplus",
          "⨺": "triminus",
          "⨻": "tritime",
          "⨼": "iprod",
          "⨿": "amalg",
          "⩀": "capdot",
          "⩂": "ncup",
          "⩃": "ncap",
          "⩄": "capand",
          "⩅": "cupor",
          "⩆": "cupcap",
          "⩇": "capcup",
          "⩈": "cupbrcap",
          "⩉": "capbrcup",
          "⩊": "cupcup",
          "⩋": "capcap",
          "⩌": "ccups",
          "⩍": "ccaps",
          "⩐": "ccupssm",
          "⩓": "And",
          "⩔": "Or",
          "⩕": "andand",
          "⩖": "oror",
          "⩗": "orslope",
          "⩘": "andslope",
          "⩚": "andv",
          "⩛": "orv",
          "⩜": "andd",
          "⩝": "ord",
          "⩟": "wedbar",
          "⩦": "sdote",
          "⩪": "simdot",
          "⩭": "congdot",
          "⩭̸": "ncongdot",
          "⩮": "easter",
          "⩯": "apacir",
          "⩰": "apE",
          "⩰̸": "napE",
          "⩱": "eplus",
          "⩲": "pluse",
          "⩳": "Esim",
          "⩷": "eDDot",
          "⩸": "equivDD",
          "⩹": "ltcir",
          "⩺": "gtcir",
          "⩻": "ltquest",
          "⩼": "gtquest",
          "⩽": "les",
          "⩽̸": "nles",
          "⩾": "ges",
          "⩾̸": "nges",
          "⩿": "lesdot",
          "⪀": "gesdot",
          "⪁": "lesdoto",
          "⪂": "gesdoto",
          "⪃": "lesdotor",
          "⪄": "gesdotol",
          "⪅": "lap",
          "⪆": "gap",
          "⪇": "lne",
          "⪈": "gne",
          "⪉": "lnap",
          "⪊": "gnap",
          "⪋": "lEg",
          "⪌": "gEl",
          "⪍": "lsime",
          "⪎": "gsime",
          "⪏": "lsimg",
          "⪐": "gsiml",
          "⪑": "lgE",
          "⪒": "glE",
          "⪓": "lesges",
          "⪔": "gesles",
          "⪕": "els",
          "⪖": "egs",
          "⪗": "elsdot",
          "⪘": "egsdot",
          "⪙": "el",
          "⪚": "eg",
          "⪝": "siml",
          "⪞": "simg",
          "⪟": "simlE",
          "⪠": "simgE",
          "⪡": "LessLess",
          "⪡̸": "NotNestedLessLess",
          "⪢": "GreaterGreater",
          "⪢̸": "NotNestedGreaterGreater",
          "⪤": "glj",
          "⪥": "gla",
          "⪦": "ltcc",
          "⪧": "gtcc",
          "⪨": "lescc",
          "⪩": "gescc",
          "⪪": "smt",
          "⪫": "lat",
          "⪬": "smte",
          "⪬︀": "smtes",
          "⪭": "late",
          "⪭︀": "lates",
          "⪮": "bumpE",
          "⪯": "pre",
          "⪯̸": "npre",
          "⪰": "sce",
          "⪰̸": "nsce",
          "⪳": "prE",
          "⪴": "scE",
          "⪵": "prnE",
          "⪶": "scnE",
          "⪷": "prap",
          "⪸": "scap",
          "⪹": "prnap",
          "⪺": "scnap",
          "⪻": "Pr",
          "⪼": "Sc",
          "⪽": "subdot",
          "⪾": "supdot",
          "⪿": "subplus",
          "⫀": "supplus",
          "⫁": "submult",
          "⫂": "supmult",
          "⫃": "subedot",
          "⫄": "supedot",
          "⫅": "subE",
          "⫅̸": "nsubE",
          "⫆": "supE",
          "⫆̸": "nsupE",
          "⫇": "subsim",
          "⫈": "supsim",
          "⫋︀": "vsubnE",
          "⫋": "subnE",
          "⫌︀": "vsupnE",
          "⫌": "supnE",
          "⫏": "csub",
          "⫐": "csup",
          "⫑": "csube",
          "⫒": "csupe",
          "⫓": "subsup",
          "⫔": "supsub",
          "⫕": "subsub",
          "⫖": "supsup",
          "⫗": "suphsub",
          "⫘": "supdsub",
          "⫙": "forkv",
          "⫚": "topfork",
          "⫛": "mlcp",
          "⫤": "Dashv",
          "⫦": "Vdashl",
          "⫧": "Barv",
          "⫨": "vBar",
          "⫩": "vBarv",
          "⫫": "Vbar",
          "⫬": "Not",
          "⫭": "bNot",
          "⫮": "rnmid",
          "⫯": "cirmid",
          "⫰": "midcir",
          "⫱": "topcir",
          "⫲": "nhpar",
          "⫳": "parsim",
          "⫽": "parsl",
          "⫽⃥": "nparsl",
          "♭": "flat",
          "♮": "natur",
          "♯": "sharp",
          "\xa4": "curren",
          "\xa2": "cent",
          $: "dollar",
          "\xa3": "pound",
          "\xa5": "yen",
          "€": "euro",
          "\xb9": "sup1",
          "\xbd": "half",
          "⅓": "frac13",
          "\xbc": "frac14",
          "⅕": "frac15",
          "⅙": "frac16",
          "⅛": "frac18",
          "\xb2": "sup2",
          "⅔": "frac23",
          "⅖": "frac25",
          "\xb3": "sup3",
          "\xbe": "frac34",
          "⅗": "frac35",
          "⅜": "frac38",
          "⅘": "frac45",
          "⅚": "frac56",
          "⅝": "frac58",
          "⅞": "frac78",
          "\uD835\uDCB6": "ascr",
          "\uD835\uDD52": "aopf",
          "\uD835\uDD1E": "afr",
          "\uD835\uDD38": "Aopf",
          "\uD835\uDD04": "Afr",
          "\uD835\uDC9C": "Ascr",
          ª: "ordf",
          á: "aacute",
          Á: "Aacute",
          à: "agrave",
          À: "Agrave",
          ă: "abreve",
          Ă: "Abreve",
          â: "acirc",
          Â: "Acirc",
          å: "aring",
          Å: "angst",
          ä: "auml",
          Ä: "Auml",
          ã: "atilde",
          Ã: "Atilde",
          ą: "aogon",
          Ą: "Aogon",
          ā: "amacr",
          Ā: "Amacr",
          æ: "aelig",
          Æ: "AElig",
          "\uD835\uDCB7": "bscr",
          "\uD835\uDD53": "bopf",
          "\uD835\uDD1F": "bfr",
          "\uD835\uDD39": "Bopf",
          ℬ: "Bscr",
          "\uD835\uDD05": "Bfr",
          "\uD835\uDD20": "cfr",
          "\uD835\uDCB8": "cscr",
          "\uD835\uDD54": "copf",
          ℭ: "Cfr",
          "\uD835\uDC9E": "Cscr",
          ℂ: "Copf",
          ć: "cacute",
          Ć: "Cacute",
          ĉ: "ccirc",
          Ĉ: "Ccirc",
          č: "ccaron",
          Č: "Ccaron",
          ċ: "cdot",
          Ċ: "Cdot",
          ç: "ccedil",
          Ç: "Ccedil",
          "℅": "incare",
          "\uD835\uDD21": "dfr",
          ⅆ: "dd",
          "\uD835\uDD55": "dopf",
          "\uD835\uDCB9": "dscr",
          "\uD835\uDC9F": "Dscr",
          "\uD835\uDD07": "Dfr",
          ⅅ: "DD",
          "\uD835\uDD3B": "Dopf",
          ď: "dcaron",
          Ď: "Dcaron",
          đ: "dstrok",
          Đ: "Dstrok",
          ð: "eth",
          Ð: "ETH",
          ⅇ: "ee",
          ℯ: "escr",
          "\uD835\uDD22": "efr",
          "\uD835\uDD56": "eopf",
          ℰ: "Escr",
          "\uD835\uDD08": "Efr",
          "\uD835\uDD3C": "Eopf",
          é: "eacute",
          É: "Eacute",
          è: "egrave",
          È: "Egrave",
          ê: "ecirc",
          Ê: "Ecirc",
          ě: "ecaron",
          Ě: "Ecaron",
          ë: "euml",
          Ë: "Euml",
          ė: "edot",
          Ė: "Edot",
          ę: "eogon",
          Ę: "Eogon",
          ē: "emacr",
          Ē: "Emacr",
          "\uD835\uDD23": "ffr",
          "\uD835\uDD57": "fopf",
          "\uD835\uDCBB": "fscr",
          "\uD835\uDD09": "Ffr",
          "\uD835\uDD3D": "Fopf",
          ℱ: "Fscr",
          ﬀ: "fflig",
          ﬃ: "ffilig",
          ﬄ: "ffllig",
          ﬁ: "filig",
          fj: "fjlig",
          ﬂ: "fllig",
          ƒ: "fnof",
          ℊ: "gscr",
          "\uD835\uDD58": "gopf",
          "\uD835\uDD24": "gfr",
          "\uD835\uDCA2": "Gscr",
          "\uD835\uDD3E": "Gopf",
          "\uD835\uDD0A": "Gfr",
          ǵ: "gacute",
          ğ: "gbreve",
          Ğ: "Gbreve",
          ĝ: "gcirc",
          Ĝ: "Gcirc",
          ġ: "gdot",
          Ġ: "Gdot",
          Ģ: "Gcedil",
          "\uD835\uDD25": "hfr",
          ℎ: "planckh",
          "\uD835\uDCBD": "hscr",
          "\uD835\uDD59": "hopf",
          ℋ: "Hscr",
          ℌ: "Hfr",
          ℍ: "Hopf",
          ĥ: "hcirc",
          Ĥ: "Hcirc",
          ℏ: "hbar",
          ħ: "hstrok",
          Ħ: "Hstrok",
          "\uD835\uDD5A": "iopf",
          "\uD835\uDD26": "ifr",
          "\uD835\uDCBE": "iscr",
          ⅈ: "ii",
          "\uD835\uDD40": "Iopf",
          ℐ: "Iscr",
          ℑ: "Im",
          í: "iacute",
          Í: "Iacute",
          ì: "igrave",
          Ì: "Igrave",
          î: "icirc",
          Î: "Icirc",
          ï: "iuml",
          Ï: "Iuml",
          ĩ: "itilde",
          Ĩ: "Itilde",
          İ: "Idot",
          į: "iogon",
          Į: "Iogon",
          ī: "imacr",
          Ī: "Imacr",
          ĳ: "ijlig",
          Ĳ: "IJlig",
          ı: "imath",
          "\uD835\uDCBF": "jscr",
          "\uD835\uDD5B": "jopf",
          "\uD835\uDD27": "jfr",
          "\uD835\uDCA5": "Jscr",
          "\uD835\uDD0D": "Jfr",
          "\uD835\uDD41": "Jopf",
          ĵ: "jcirc",
          Ĵ: "Jcirc",
          ȷ: "jmath",
          "\uD835\uDD5C": "kopf",
          "\uD835\uDCC0": "kscr",
          "\uD835\uDD28": "kfr",
          "\uD835\uDCA6": "Kscr",
          "\uD835\uDD42": "Kopf",
          "\uD835\uDD0E": "Kfr",
          ķ: "kcedil",
          Ķ: "Kcedil",
          "\uD835\uDD29": "lfr",
          "\uD835\uDCC1": "lscr",
          ℓ: "ell",
          "\uD835\uDD5D": "lopf",
          ℒ: "Lscr",
          "\uD835\uDD0F": "Lfr",
          "\uD835\uDD43": "Lopf",
          ĺ: "lacute",
          Ĺ: "Lacute",
          ľ: "lcaron",
          Ľ: "Lcaron",
          ļ: "lcedil",
          Ļ: "Lcedil",
          ł: "lstrok",
          Ł: "Lstrok",
          ŀ: "lmidot",
          Ŀ: "Lmidot",
          "\uD835\uDD2A": "mfr",
          "\uD835\uDD5E": "mopf",
          "\uD835\uDCC2": "mscr",
          "\uD835\uDD10": "Mfr",
          "\uD835\uDD44": "Mopf",
          ℳ: "Mscr",
          "\uD835\uDD2B": "nfr",
          "\uD835\uDD5F": "nopf",
          "\uD835\uDCC3": "nscr",
          ℕ: "Nopf",
          "\uD835\uDCA9": "Nscr",
          "\uD835\uDD11": "Nfr",
          ń: "nacute",
          Ń: "Nacute",
          ň: "ncaron",
          Ň: "Ncaron",
          ñ: "ntilde",
          Ñ: "Ntilde",
          ņ: "ncedil",
          Ņ: "Ncedil",
          "№": "numero",
          ŋ: "eng",
          Ŋ: "ENG",
          "\uD835\uDD60": "oopf",
          "\uD835\uDD2C": "ofr",
          ℴ: "oscr",
          "\uD835\uDCAA": "Oscr",
          "\uD835\uDD12": "Ofr",
          "\uD835\uDD46": "Oopf",
          º: "ordm",
          ó: "oacute",
          Ó: "Oacute",
          ò: "ograve",
          Ò: "Ograve",
          ô: "ocirc",
          Ô: "Ocirc",
          ö: "ouml",
          Ö: "Ouml",
          ő: "odblac",
          Ő: "Odblac",
          õ: "otilde",
          Õ: "Otilde",
          ø: "oslash",
          Ø: "Oslash",
          ō: "omacr",
          Ō: "Omacr",
          œ: "oelig",
          Œ: "OElig",
          "\uD835\uDD2D": "pfr",
          "\uD835\uDCC5": "pscr",
          "\uD835\uDD61": "popf",
          ℙ: "Popf",
          "\uD835\uDD13": "Pfr",
          "\uD835\uDCAB": "Pscr",
          "\uD835\uDD62": "qopf",
          "\uD835\uDD2E": "qfr",
          "\uD835\uDCC6": "qscr",
          "\uD835\uDCAC": "Qscr",
          "\uD835\uDD14": "Qfr",
          ℚ: "Qopf",
          ĸ: "kgreen",
          "\uD835\uDD2F": "rfr",
          "\uD835\uDD63": "ropf",
          "\uD835\uDCC7": "rscr",
          ℛ: "Rscr",
          ℜ: "Re",
          ℝ: "Ropf",
          ŕ: "racute",
          Ŕ: "Racute",
          ř: "rcaron",
          Ř: "Rcaron",
          ŗ: "rcedil",
          Ŗ: "Rcedil",
          "\uD835\uDD64": "sopf",
          "\uD835\uDCC8": "sscr",
          "\uD835\uDD30": "sfr",
          "\uD835\uDD4A": "Sopf",
          "\uD835\uDD16": "Sfr",
          "\uD835\uDCAE": "Sscr",
          "Ⓢ": "oS",
          ś: "sacute",
          Ś: "Sacute",
          ŝ: "scirc",
          Ŝ: "Scirc",
          š: "scaron",
          Š: "Scaron",
          ş: "scedil",
          Ş: "Scedil",
          ß: "szlig",
          "\uD835\uDD31": "tfr",
          "\uD835\uDCC9": "tscr",
          "\uD835\uDD65": "topf",
          "\uD835\uDCAF": "Tscr",
          "\uD835\uDD17": "Tfr",
          "\uD835\uDD4B": "Topf",
          ť: "tcaron",
          Ť: "Tcaron",
          ţ: "tcedil",
          Ţ: "Tcedil",
          "™": "trade",
          ŧ: "tstrok",
          Ŧ: "Tstrok",
          "\uD835\uDCCA": "uscr",
          "\uD835\uDD66": "uopf",
          "\uD835\uDD32": "ufr",
          "\uD835\uDD4C": "Uopf",
          "\uD835\uDD18": "Ufr",
          "\uD835\uDCB0": "Uscr",
          ú: "uacute",
          Ú: "Uacute",
          ù: "ugrave",
          Ù: "Ugrave",
          ŭ: "ubreve",
          Ŭ: "Ubreve",
          û: "ucirc",
          Û: "Ucirc",
          ů: "uring",
          Ů: "Uring",
          ü: "uuml",
          Ü: "Uuml",
          ű: "udblac",
          Ű: "Udblac",
          ũ: "utilde",
          Ũ: "Utilde",
          ų: "uogon",
          Ų: "Uogon",
          ū: "umacr",
          Ū: "Umacr",
          "\uD835\uDD33": "vfr",
          "\uD835\uDD67": "vopf",
          "\uD835\uDCCB": "vscr",
          "\uD835\uDD19": "Vfr",
          "\uD835\uDD4D": "Vopf",
          "\uD835\uDCB1": "Vscr",
          "\uD835\uDD68": "wopf",
          "\uD835\uDCCC": "wscr",
          "\uD835\uDD34": "wfr",
          "\uD835\uDCB2": "Wscr",
          "\uD835\uDD4E": "Wopf",
          "\uD835\uDD1A": "Wfr",
          ŵ: "wcirc",
          Ŵ: "Wcirc",
          "\uD835\uDD35": "xfr",
          "\uD835\uDCCD": "xscr",
          "\uD835\uDD69": "xopf",
          "\uD835\uDD4F": "Xopf",
          "\uD835\uDD1B": "Xfr",
          "\uD835\uDCB3": "Xscr",
          "\uD835\uDD36": "yfr",
          "\uD835\uDCCE": "yscr",
          "\uD835\uDD6A": "yopf",
          "\uD835\uDCB4": "Yscr",
          "\uD835\uDD1C": "Yfr",
          "\uD835\uDD50": "Yopf",
          ý: "yacute",
          Ý: "Yacute",
          ŷ: "ycirc",
          Ŷ: "Ycirc",
          ÿ: "yuml",
          Ÿ: "Yuml",
          "\uD835\uDCCF": "zscr",
          "\uD835\uDD37": "zfr",
          "\uD835\uDD6B": "zopf",
          ℨ: "Zfr",
          ℤ: "Zopf",
          "\uD835\uDCB5": "Zscr",
          ź: "zacute",
          Ź: "Zacute",
          ž: "zcaron",
          Ž: "Zcaron",
          ż: "zdot",
          Ż: "Zdot",
          Ƶ: "imped",
          þ: "thorn",
          Þ: "THORN",
          ŉ: "napos",
          α: "alpha",
          Α: "Alpha",
          β: "beta",
          Β: "Beta",
          γ: "gamma",
          Γ: "Gamma",
          δ: "delta",
          Δ: "Delta",
          ε: "epsi",
          ϵ: "epsiv",
          Ε: "Epsilon",
          ϝ: "gammad",
          Ϝ: "Gammad",
          ζ: "zeta",
          Ζ: "Zeta",
          η: "eta",
          Η: "Eta",
          θ: "theta",
          ϑ: "thetav",
          Θ: "Theta",
          ι: "iota",
          Ι: "Iota",
          κ: "kappa",
          ϰ: "kappav",
          Κ: "Kappa",
          λ: "lambda",
          Λ: "Lambda",
          μ: "mu",
          µ: "micro",
          Μ: "Mu",
          ν: "nu",
          Ν: "Nu",
          ξ: "xi",
          Ξ: "Xi",
          ο: "omicron",
          Ο: "Omicron",
          π: "pi",
          ϖ: "piv",
          Π: "Pi",
          ρ: "rho",
          ϱ: "rhov",
          Ρ: "Rho",
          σ: "sigma",
          Σ: "Sigma",
          ς: "sigmaf",
          τ: "tau",
          Τ: "Tau",
          υ: "upsi",
          Υ: "Upsilon",
          ϒ: "Upsi",
          φ: "phi",
          ϕ: "phiv",
          Φ: "Phi",
          χ: "chi",
          Χ: "Chi",
          ψ: "psi",
          Ψ: "Psi",
          ω: "omega",
          Ω: "ohm",
          а: "acy",
          А: "Acy",
          б: "bcy",
          Б: "Bcy",
          в: "vcy",
          В: "Vcy",
          г: "gcy",
          Г: "Gcy",
          ѓ: "gjcy",
          Ѓ: "GJcy",
          д: "dcy",
          Д: "Dcy",
          ђ: "djcy",
          Ђ: "DJcy",
          е: "iecy",
          Е: "IEcy",
          ё: "iocy",
          Ё: "IOcy",
          є: "jukcy",
          Є: "Jukcy",
          ж: "zhcy",
          Ж: "ZHcy",
          з: "zcy",
          З: "Zcy",
          ѕ: "dscy",
          Ѕ: "DScy",
          и: "icy",
          И: "Icy",
          і: "iukcy",
          І: "Iukcy",
          ї: "yicy",
          Ї: "YIcy",
          й: "jcy",
          Й: "Jcy",
          ј: "jsercy",
          Ј: "Jsercy",
          к: "kcy",
          К: "Kcy",
          ќ: "kjcy",
          Ќ: "KJcy",
          л: "lcy",
          Л: "Lcy",
          љ: "ljcy",
          Љ: "LJcy",
          м: "mcy",
          М: "Mcy",
          н: "ncy",
          Н: "Ncy",
          њ: "njcy",
          Њ: "NJcy",
          о: "ocy",
          О: "Ocy",
          п: "pcy",
          П: "Pcy",
          р: "rcy",
          Р: "Rcy",
          с: "scy",
          С: "Scy",
          т: "tcy",
          Т: "Tcy",
          ћ: "tshcy",
          Ћ: "TSHcy",
          у: "ucy",
          У: "Ucy",
          ў: "ubrcy",
          Ў: "Ubrcy",
          ф: "fcy",
          Ф: "Fcy",
          х: "khcy",
          Х: "KHcy",
          ц: "tscy",
          Ц: "TScy",
          ч: "chcy",
          Ч: "CHcy",
          џ: "dzcy",
          Џ: "DZcy",
          ш: "shcy",
          Ш: "SHcy",
          щ: "shchcy",
          Щ: "SHCHcy",
          ъ: "hardcy",
          Ъ: "HARDcy",
          ы: "ycy",
          Ы: "Ycy",
          ь: "softcy",
          Ь: "SOFTcy",
          э: "ecy",
          Э: "Ecy",
          ю: "yucy",
          Ю: "YUcy",
          я: "yacy",
          Я: "YAcy",
          ℵ: "aleph",
          ℶ: "beth",
          ℷ: "gimel",
          ℸ: "daleth",
        }),
        (u = /["&'<>`]/g),
        (p = {
          '"': "&quot;",
          "&": "&amp;",
          "'": "&#x27;",
          "<": "&lt;",
          ">": "&gt;",
          "`": "&#x60;",
        }),
        (d = /&#(?:[xX][^a-fA-F0-9]|[^0-9xX])/),
        (h =
          /[\0-\x08\x0B\x0E-\x1F\x7F-\x9F\uFDD0-\uFDEF\uFFFE\uFFFF]|[\uD83F\uD87F\uD8BF\uD8FF\uD93F\uD97F\uD9BF\uD9FF\uDA3F\uDA7F\uDABF\uDAFF\uDB3F\uDB7F\uDBBF\uDBFF][\uDFFE\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/),
        (f =
          /&(CounterClockwiseContourIntegral|DoubleLongLeftRightArrow|ClockwiseContourIntegral|NotNestedGreaterGreater|NotSquareSupersetEqual|DiacriticalDoubleAcute|NotRightTriangleEqual|NotSucceedsSlantEqual|NotPrecedesSlantEqual|CloseCurlyDoubleQuote|NegativeVeryThinSpace|DoubleContourIntegral|FilledVerySmallSquare|CapitalDifferentialD|OpenCurlyDoubleQuote|EmptyVerySmallSquare|NestedGreaterGreater|DoubleLongRightArrow|NotLeftTriangleEqual|NotGreaterSlantEqual|ReverseUpEquilibrium|DoubleLeftRightArrow|NotSquareSubsetEqual|NotDoubleVerticalBar|RightArrowLeftArrow|NotGreaterFullEqual|NotRightTriangleBar|SquareSupersetEqual|DownLeftRightVector|DoubleLongLeftArrow|leftrightsquigarrow|LeftArrowRightArrow|NegativeMediumSpace|blacktriangleright|RightDownVectorBar|PrecedesSlantEqual|RightDoubleBracket|SucceedsSlantEqual|NotLeftTriangleBar|RightTriangleEqual|SquareIntersection|RightDownTeeVector|ReverseEquilibrium|NegativeThickSpace|longleftrightarrow|Longleftrightarrow|LongLeftRightArrow|DownRightTeeVector|DownRightVectorBar|GreaterSlantEqual|SquareSubsetEqual|LeftDownVectorBar|LeftDoubleBracket|VerticalSeparator|rightleftharpoons|NotGreaterGreater|NotSquareSuperset|blacktriangleleft|blacktriangledown|NegativeThinSpace|LeftDownTeeVector|NotLessSlantEqual|leftrightharpoons|DoubleUpDownArrow|DoubleVerticalBar|LeftTriangleEqual|FilledSmallSquare|twoheadrightarrow|NotNestedLessLess|DownLeftTeeVector|DownLeftVectorBar|RightAngleBracket|NotTildeFullEqual|NotReverseElement|RightUpDownVector|DiacriticalTilde|NotSucceedsTilde|circlearrowright|NotPrecedesEqual|rightharpoondown|DoubleRightArrow|NotSucceedsEqual|NonBreakingSpace|NotRightTriangle|LessEqualGreater|RightUpTeeVector|LeftAngleBracket|GreaterFullEqual|DownArrowUpArrow|RightUpVectorBar|twoheadleftarrow|GreaterEqualLess|downharpoonright|RightTriangleBar|ntrianglerighteq|NotSupersetEqual|LeftUpDownVector|DiacriticalAcute|rightrightarrows|vartriangleright|UpArrowDownArrow|DiacriticalGrave|UnderParenthesis|EmptySmallSquare|LeftUpVectorBar|leftrightarrows|DownRightVector|downharpoonleft|trianglerighteq|ShortRightArrow|OverParenthesis|DoubleLeftArrow|DoubleDownArrow|NotSquareSubset|bigtriangledown|ntrianglelefteq|UpperRightArrow|curvearrowright|vartriangleleft|NotLeftTriangle|nleftrightarrow|LowerRightArrow|NotHumpDownHump|NotGreaterTilde|rightthreetimes|LeftUpTeeVector|NotGreaterEqual|straightepsilon|LeftTriangleBar|rightsquigarrow|ContourIntegral|rightleftarrows|CloseCurlyQuote|RightDownVector|LeftRightVector|nLeftrightarrow|leftharpoondown|circlearrowleft|SquareSuperset|OpenCurlyQuote|hookrightarrow|HorizontalLine|DiacriticalDot|NotLessGreater|ntriangleright|DoubleRightTee|InvisibleComma|InvisibleTimes|LowerLeftArrow|DownLeftVector|NotSubsetEqual|curvearrowleft|trianglelefteq|NotVerticalBar|TildeFullEqual|downdownarrows|NotGreaterLess|RightTeeVector|ZeroWidthSpace|looparrowright|LongRightArrow|doublebarwedge|ShortLeftArrow|ShortDownArrow|RightVectorBar|GreaterGreater|ReverseElement|rightharpoonup|LessSlantEqual|leftthreetimes|upharpoonright|rightarrowtail|LeftDownVector|Longrightarrow|NestedLessLess|UpperLeftArrow|nshortparallel|leftleftarrows|leftrightarrow|Leftrightarrow|LeftRightArrow|longrightarrow|upharpoonleft|RightArrowBar|ApplyFunction|LeftTeeVector|leftarrowtail|NotEqualTilde|varsubsetneqq|varsupsetneqq|RightTeeArrow|SucceedsEqual|SucceedsTilde|LeftVectorBar|SupersetEqual|hookleftarrow|DifferentialD|VerticalTilde|VeryThinSpace|blacktriangle|bigtriangleup|LessFullEqual|divideontimes|leftharpoonup|UpEquilibrium|ntriangleleft|RightTriangle|measuredangle|shortparallel|longleftarrow|Longleftarrow|LongLeftArrow|DoubleLeftTee|Poincareplane|PrecedesEqual|triangleright|DoubleUpArrow|RightUpVector|fallingdotseq|looparrowleft|PrecedesTilde|NotTildeEqual|NotTildeTilde|smallsetminus|Proportional|triangleleft|triangledown|UnderBracket|NotHumpEqual|exponentiale|ExponentialE|NotLessTilde|HilbertSpace|RightCeiling|blacklozenge|varsupsetneq|HumpDownHump|GreaterEqual|VerticalLine|LeftTeeArrow|NotLessEqual|DownTeeArrow|LeftTriangle|varsubsetneq|Intersection|NotCongruent|DownArrowBar|LeftUpVector|LeftArrowBar|risingdotseq|GreaterTilde|RoundImplies|SquareSubset|ShortUpArrow|NotSuperset|quaternions|precnapprox|backepsilon|preccurlyeq|OverBracket|blacksquare|MediumSpace|VerticalBar|circledcirc|circleddash|CircleMinus|CircleTimes|LessGreater|curlyeqprec|curlyeqsucc|diamondsuit|UpDownArrow|Updownarrow|RuleDelayed|Rrightarrow|updownarrow|RightVector|nRightarrow|nrightarrow|eqslantless|LeftCeiling|Equilibrium|SmallCircle|expectation|NotSucceeds|thickapprox|GreaterLess|SquareUnion|NotPrecedes|NotLessLess|straightphi|succnapprox|succcurlyeq|SubsetEqual|sqsupseteq|Proportion|Laplacetrf|ImaginaryI|supsetneqq|NotGreater|gtreqqless|NotElement|ThickSpace|TildeEqual|TildeTilde|Fouriertrf|rmoustache|EqualTilde|eqslantgtr|UnderBrace|LeftVector|UpArrowBar|nLeftarrow|nsubseteqq|subsetneqq|nsupseteqq|nleftarrow|succapprox|lessapprox|UpTeeArrow|upuparrows|curlywedge|lesseqqgtr|varepsilon|varnothing|RightFloor|complement|CirclePlus|sqsubseteq|Lleftarrow|circledast|RightArrow|Rightarrow|rightarrow|lmoustache|Bernoullis|precapprox|mapstoleft|mapstodown|longmapsto|dotsquare|downarrow|DoubleDot|nsubseteq|supsetneq|leftarrow|nsupseteq|subsetneq|ThinSpace|ngeqslant|subseteqq|HumpEqual|NotSubset|triangleq|NotCupCap|lesseqgtr|heartsuit|TripleDot|Leftarrow|Coproduct|Congruent|varpropto|complexes|gvertneqq|LeftArrow|LessTilde|supseteqq|MinusPlus|CircleDot|nleqslant|NotExists|gtreqless|nparallel|UnionPlus|LeftFloor|checkmark|CenterDot|centerdot|Mellintrf|gtrapprox|bigotimes|OverBrace|spadesuit|therefore|pitchfork|rationals|PlusMinus|Backslash|Therefore|DownBreve|backsimeq|backprime|DownArrow|nshortmid|Downarrow|lvertneqq|eqvparsl|imagline|imagpart|infintie|integers|Integral|intercal|LessLess|Uarrocir|intlarhk|sqsupset|angmsdaf|sqsubset|llcorner|vartheta|cupbrcap|lnapprox|Superset|SuchThat|succnsim|succneqq|angmsdag|biguplus|curlyvee|trpezium|Succeeds|NotTilde|bigwedge|angmsdah|angrtvbd|triminus|cwconint|fpartint|lrcorner|smeparsl|subseteq|urcorner|lurdshar|laemptyv|DDotrahd|approxeq|ldrushar|awconint|mapstoup|backcong|shortmid|triangle|geqslant|gesdotol|timesbar|circledR|circledS|setminus|multimap|naturals|scpolint|ncongdot|RightTee|boxminus|gnapprox|boxtimes|andslope|thicksim|angmsdaa|varsigma|cirfnint|rtriltri|angmsdab|rppolint|angmsdac|barwedge|drbkarow|clubsuit|thetasym|bsolhsub|capbrcup|dzigrarr|doteqdot|DotEqual|dotminus|UnderBar|NotEqual|realpart|otimesas|ulcorner|hksearow|hkswarow|parallel|PartialD|elinters|emptyset|plusacir|bbrktbrk|angmsdad|pointint|bigoplus|angmsdae|Precedes|bigsqcup|varkappa|notindot|supseteq|precneqq|precnsim|profalar|profline|profsurf|leqslant|lesdotor|raemptyv|subplus|notnivb|notnivc|subrarr|zigrarr|vzigzag|submult|subedot|Element|between|cirscir|larrbfs|larrsim|lotimes|lbrksld|lbrkslu|lozenge|ldrdhar|dbkarow|bigcirc|epsilon|simrarr|simplus|ltquest|Epsilon|luruhar|gtquest|maltese|npolint|eqcolon|npreceq|bigodot|ddagger|gtrless|bnequiv|harrcir|ddotseq|equivDD|backsim|demptyv|nsqsube|nsqsupe|Upsilon|nsubset|upsilon|minusdu|nsucceq|swarrow|nsupset|coloneq|searrow|boxplus|napprox|natural|asympeq|alefsym|congdot|nearrow|bigstar|diamond|supplus|tritime|LeftTee|nvinfin|triplus|NewLine|nvltrie|nvrtrie|nwarrow|nexists|Diamond|ruluhar|Implies|supmult|angzarr|suplarr|suphsub|questeq|because|digamma|Because|olcross|bemptyv|omicron|Omicron|rotimes|NoBreak|intprod|angrtvb|orderof|uwangle|suphsol|lesdoto|orslope|DownTee|realine|cudarrl|rdldhar|OverBar|supedot|lessdot|supdsub|topfork|succsim|rbrkslu|rbrksld|pertenk|cudarrr|isindot|planckh|lessgtr|pluscir|gesdoto|plussim|plustwo|lesssim|cularrp|rarrsim|Cayleys|notinva|notinvb|notinvc|UpArrow|Uparrow|uparrow|NotLess|dwangle|precsim|Product|curarrm|Cconint|dotplus|rarrbfs|ccupssm|Cedilla|cemptyv|notniva|quatint|frac35|frac38|frac45|frac56|frac58|frac78|tridot|xoplus|gacute|gammad|Gammad|lfisht|lfloor|bigcup|sqsupe|gbreve|Gbreve|lharul|sqsube|sqcups|Gcedil|apacir|llhard|lmidot|Lmidot|lmoust|andand|sqcaps|approx|Abreve|spades|circeq|tprime|divide|topcir|Assign|topbot|gesdot|divonx|xuplus|timesd|gesles|atilde|solbar|SOFTcy|loplus|timesb|lowast|lowbar|dlcorn|dlcrop|softcy|dollar|lparlt|thksim|lrhard|Atilde|lsaquo|smashp|bigvee|thinsp|wreath|bkarow|lsquor|lstrok|Lstrok|lthree|ltimes|ltlarr|DotDot|simdot|ltrPar|weierp|xsqcup|angmsd|sigmav|sigmaf|zeetrf|Zcaron|zcaron|mapsto|vsupne|thetav|cirmid|marker|mcomma|Zacute|vsubnE|there4|gtlPar|vsubne|bottom|gtrarr|SHCHcy|shchcy|midast|midcir|middot|minusb|minusd|gtrdot|bowtie|sfrown|mnplus|models|colone|seswar|Colone|mstpos|searhk|gtrsim|nacute|Nacute|boxbox|telrec|hairsp|Tcedil|nbumpe|scnsim|ncaron|Ncaron|ncedil|Ncedil|hamilt|Scedil|nearhk|hardcy|HARDcy|tcedil|Tcaron|commat|nequiv|nesear|tcaron|target|hearts|nexist|varrho|scedil|Scaron|scaron|hellip|Sacute|sacute|hercon|swnwar|compfn|rtimes|rthree|rsquor|rsaquo|zacute|wedgeq|homtht|barvee|barwed|Barwed|rpargt|horbar|conint|swarhk|roplus|nltrie|hslash|hstrok|Hstrok|rmoust|Conint|bprime|hybull|hyphen|iacute|Iacute|supsup|supsub|supsim|varphi|coprod|brvbar|agrave|Supset|supset|igrave|Igrave|notinE|Agrave|iiiint|iinfin|copysr|wedbar|Verbar|vangrt|becaus|incare|verbar|inodot|bullet|drcorn|intcal|drcrop|cularr|vellip|Utilde|bumpeq|cupcap|dstrok|Dstrok|CupCap|cupcup|cupdot|eacute|Eacute|supdot|iquest|easter|ecaron|Ecaron|ecolon|isinsv|utilde|itilde|Itilde|curarr|succeq|Bumpeq|cacute|ulcrop|nparsl|Cacute|nprcue|egrave|Egrave|nrarrc|nrarrw|subsup|subsub|nrtrie|jsercy|nsccue|Jsercy|kappav|kcedil|Kcedil|subsim|ulcorn|nsimeq|egsdot|veebar|kgreen|capand|elsdot|Subset|subset|curren|aacute|lacute|Lacute|emptyv|ntilde|Ntilde|lagran|lambda|Lambda|capcap|Ugrave|langle|subdot|emsp13|numero|emsp14|nvdash|nvDash|nVdash|nVDash|ugrave|ufisht|nvHarr|larrfs|nvlArr|larrhk|larrlp|larrpl|nvrArr|Udblac|nwarhk|larrtl|nwnear|oacute|Oacute|latail|lAtail|sstarf|lbrace|odblac|Odblac|lbrack|udblac|odsold|eparsl|lcaron|Lcaron|ograve|Ograve|lcedil|Lcedil|Aacute|ssmile|ssetmn|squarf|ldquor|capcup|ominus|cylcty|rharul|eqcirc|dagger|rfloor|rfisht|Dagger|daleth|equals|origof|capdot|equest|dcaron|Dcaron|rdquor|oslash|Oslash|otilde|Otilde|otimes|Otimes|urcrop|Ubreve|ubreve|Yacute|Uacute|uacute|Rcedil|rcedil|urcorn|parsim|Rcaron|Vdashl|rcaron|Tstrok|percnt|period|permil|Exists|yacute|rbrack|rbrace|phmmat|ccaron|Ccaron|planck|ccedil|plankv|tstrok|female|plusdo|plusdu|ffilig|plusmn|ffllig|Ccedil|rAtail|dfisht|bernou|ratail|Rarrtl|rarrtl|angsph|rarrpl|rarrlp|rarrhk|xwedge|xotime|forall|ForAll|Vvdash|vsupnE|preceq|bigcap|frac12|frac13|frac14|primes|rarrfs|prnsim|frac15|Square|frac16|square|lesdot|frac18|frac23|propto|prurel|rarrap|rangle|puncsp|frac25|Racute|qprime|racute|lesges|frac34|abreve|AElig|eqsim|utdot|setmn|urtri|Equal|Uring|seArr|uring|searr|dashv|Dashv|mumap|nabla|iogon|Iogon|sdote|sdotb|scsim|napid|napos|equiv|natur|Acirc|dblac|erarr|nbump|iprod|erDot|ucirc|awint|esdot|angrt|ncong|isinE|scnap|Scirc|scirc|ndash|isins|Ubrcy|nearr|neArr|isinv|nedot|ubrcy|acute|Ycirc|iukcy|Iukcy|xutri|nesim|caret|jcirc|Jcirc|caron|twixt|ddarr|sccue|exist|jmath|sbquo|ngeqq|angst|ccaps|lceil|ngsim|UpTee|delta|Delta|rtrif|nharr|nhArr|nhpar|rtrie|jukcy|Jukcy|kappa|rsquo|Kappa|nlarr|nlArr|TSHcy|rrarr|aogon|Aogon|fflig|xrarr|tshcy|ccirc|nleqq|filig|upsih|nless|dharl|nlsim|fjlig|ropar|nltri|dharr|robrk|roarr|fllig|fltns|roang|rnmid|subnE|subne|lAarr|trisb|Ccirc|acirc|ccups|blank|VDash|forkv|Vdash|langd|cedil|blk12|blk14|laquo|strns|diams|notin|vDash|larrb|blk34|block|disin|uplus|vdash|vBarv|aelig|starf|Wedge|check|xrArr|lates|lbarr|lBarr|notni|lbbrk|bcong|frasl|lbrke|frown|vrtri|vprop|vnsup|gamma|Gamma|wedge|xodot|bdquo|srarr|doteq|ldquo|boxdl|boxdL|gcirc|Gcirc|boxDl|boxDL|boxdr|boxdR|boxDr|TRADE|trade|rlhar|boxDR|vnsub|npart|vltri|rlarr|boxhd|boxhD|nprec|gescc|nrarr|nrArr|boxHd|boxHD|boxhu|boxhU|nrtri|boxHu|clubs|boxHU|times|colon|Colon|gimel|xlArr|Tilde|nsime|tilde|nsmid|nspar|THORN|thorn|xlarr|nsube|nsubE|thkap|xhArr|comma|nsucc|boxul|boxuL|nsupe|nsupE|gneqq|gnsim|boxUl|boxUL|grave|boxur|boxuR|boxUr|boxUR|lescc|angle|bepsi|boxvh|varpi|boxvH|numsp|Theta|gsime|gsiml|theta|boxVh|boxVH|boxvl|gtcir|gtdot|boxvL|boxVl|boxVL|crarr|cross|Cross|nvsim|boxvr|nwarr|nwArr|sqsup|dtdot|Uogon|lhard|lharu|dtrif|ocirc|Ocirc|lhblk|duarr|odash|sqsub|Hacek|sqcup|llarr|duhar|oelig|OElig|ofcir|boxvR|uogon|lltri|boxVr|csube|uuarr|ohbar|csupe|ctdot|olarr|olcir|harrw|oline|sqcap|omacr|Omacr|omega|Omega|boxVR|aleph|lneqq|lnsim|loang|loarr|rharu|lobrk|hcirc|operp|oplus|rhard|Hcirc|orarr|Union|order|ecirc|Ecirc|cuepr|szlig|cuesc|breve|reals|eDDot|Breve|hoarr|lopar|utrif|rdquo|Umacr|umacr|efDot|swArr|ultri|alpha|rceil|ovbar|swarr|Wcirc|wcirc|smtes|smile|bsemi|lrarr|aring|parsl|lrhar|bsime|uhblk|lrtri|cupor|Aring|uharr|uharl|slarr|rbrke|bsolb|lsime|rbbrk|RBarr|lsimg|phone|rBarr|rbarr|icirc|lsquo|Icirc|emacr|Emacr|ratio|simne|plusb|simlE|simgE|simeq|pluse|ltcir|ltdot|empty|xharr|xdtri|iexcl|Alpha|ltrie|rarrw|pound|ltrif|xcirc|bumpe|prcue|bumpE|asymp|amacr|cuvee|Sigma|sigma|iiint|udhar|iiota|ijlig|IJlig|supnE|imacr|Imacr|prime|Prime|image|prnap|eogon|Eogon|rarrc|mdash|mDDot|cuwed|imath|supne|imped|Amacr|udarr|prsim|micro|rarrb|cwint|raquo|infin|eplus|range|rangd|Ucirc|radic|minus|amalg|veeeq|rAarr|epsiv|ycirc|quest|sharp|quot|zwnj|Qscr|race|qscr|Qopf|qopf|qint|rang|Rang|Zscr|zscr|Zopf|zopf|rarr|rArr|Rarr|Pscr|pscr|prop|prod|prnE|prec|ZHcy|zhcy|prap|Zeta|zeta|Popf|popf|Zdot|plus|zdot|Yuml|yuml|phiv|YUcy|yucy|Yscr|yscr|perp|Yopf|yopf|part|para|YIcy|Ouml|rcub|yicy|YAcy|rdca|ouml|osol|Oscr|rdsh|yacy|real|oscr|xvee|andd|rect|andv|Xscr|oror|ordm|ordf|xscr|ange|aopf|Aopf|rHar|Xopf|opar|Oopf|xopf|xnis|rhov|oopf|omid|xmap|oint|apid|apos|ogon|ascr|Ascr|odot|odiv|xcup|xcap|ocir|oast|nvlt|nvle|nvgt|nvge|nvap|Wscr|wscr|auml|ntlg|ntgl|nsup|nsub|nsim|Nscr|nscr|nsce|Wopf|ring|npre|wopf|npar|Auml|Barv|bbrk|Nopf|nopf|nmid|nLtv|beta|ropf|Ropf|Beta|beth|nles|rpar|nleq|bnot|bNot|nldr|NJcy|rscr|Rscr|Vscr|vscr|rsqb|njcy|bopf|nisd|Bopf|rtri|Vopf|nGtv|ngtr|vopf|boxh|boxH|boxv|nges|ngeq|boxV|bscr|scap|Bscr|bsim|Vert|vert|bsol|bull|bump|caps|cdot|ncup|scnE|ncap|nbsp|napE|Cdot|cent|sdot|Vbar|nang|vBar|chcy|Mscr|mscr|sect|semi|CHcy|Mopf|mopf|sext|circ|cire|mldr|mlcp|cirE|comp|shcy|SHcy|vArr|varr|cong|copf|Copf|copy|COPY|malt|male|macr|lvnE|cscr|ltri|sime|ltcc|simg|Cscr|siml|csub|Uuml|lsqb|lsim|uuml|csup|Lscr|lscr|utri|smid|lpar|cups|smte|lozf|darr|Lopf|Uscr|solb|lopf|sopf|Sopf|lneq|uscr|spar|dArr|lnap|Darr|dash|Sqrt|LJcy|ljcy|lHar|dHar|Upsi|upsi|diam|lesg|djcy|DJcy|leqq|dopf|Dopf|dscr|Dscr|dscy|ldsh|ldca|squf|DScy|sscr|Sscr|dsol|lcub|late|star|Star|Uopf|Larr|lArr|larr|uopf|dtri|dzcy|sube|subE|Lang|lang|Kscr|kscr|Kopf|kopf|KJcy|kjcy|KHcy|khcy|DZcy|ecir|edot|eDot|Jscr|jscr|succ|Jopf|jopf|Edot|uHar|emsp|ensp|Iuml|iuml|eopf|isin|Iscr|iscr|Eopf|epar|sung|epsi|escr|sup1|sup2|sup3|Iota|iota|supe|supE|Iopf|iopf|IOcy|iocy|Escr|esim|Esim|imof|Uarr|QUOT|uArr|uarr|euml|IEcy|iecy|Idot|Euml|euro|excl|Hscr|hscr|Hopf|hopf|TScy|tscy|Tscr|hbar|tscr|flat|tbrk|fnof|hArr|harr|half|fopf|Fopf|tdot|gvnE|fork|trie|gtcc|fscr|Fscr|gdot|gsim|Gscr|gscr|Gopf|gopf|gneq|Gdot|tosa|gnap|Topf|topf|geqq|toea|GJcy|gjcy|tint|gesl|mid|Sfr|ggg|top|ges|gla|glE|glj|geq|gne|gEl|gel|gnE|Gcy|gcy|gap|Tfr|tfr|Tcy|tcy|Hat|Tau|Ffr|tau|Tab|hfr|Hfr|ffr|Fcy|fcy|icy|Icy|iff|ETH|eth|ifr|Ifr|Eta|eta|int|Int|Sup|sup|ucy|Ucy|Sum|sum|jcy|ENG|ufr|Ufr|eng|Jcy|jfr|els|ell|egs|Efr|efr|Jfr|uml|kcy|Kcy|Ecy|ecy|kfr|Kfr|lap|Sub|sub|lat|lcy|Lcy|leg|Dot|dot|lEg|leq|les|squ|div|die|lfr|Lfr|lgE|Dfr|dfr|Del|deg|Dcy|dcy|lne|lnE|sol|loz|smt|Cup|lrm|cup|lsh|Lsh|sim|shy|map|Map|mcy|Mcy|mfr|Mfr|mho|gfr|Gfr|sfr|cir|Chi|chi|nap|Cfr|vcy|Vcy|cfr|Scy|scy|ncy|Ncy|vee|Vee|Cap|cap|nfr|scE|sce|Nfr|nge|ngE|nGg|vfr|Vfr|ngt|bot|nGt|nis|niv|Rsh|rsh|nle|nlE|bne|Bfr|bfr|nLl|nlt|nLt|Bcy|bcy|not|Not|rlm|wfr|Wfr|npr|nsc|num|ocy|ast|Ocy|ofr|xfr|Xfr|Ofr|ogt|ohm|apE|olt|Rho|ape|rho|Rfr|rfr|ord|REG|ang|reg|orv|And|and|AMP|Rcy|amp|Afr|ycy|Ycy|yen|yfr|Yfr|rcy|par|pcy|Pcy|pfr|Pfr|phi|Phi|afr|Acy|acy|zcy|Zcy|piv|acE|acd|zfr|Zfr|pre|prE|psi|Psi|qfr|Qfr|zwj|Or|ge|Gg|gt|gg|el|oS|lt|Lt|LT|Re|lg|gl|eg|ne|Im|it|le|DD|wp|wr|nu|Nu|dd|lE|Sc|sc|pi|Pi|ee|af|ll|Ll|rx|gE|xi|pm|Xi|ic|pr|Pr|in|ni|mp|mu|ac|Mu|or|ap|Gt|GT|ii);|&(Aacute|Agrave|Atilde|Ccedil|Eacute|Egrave|Iacute|Igrave|Ntilde|Oacute|Ograve|Oslash|Otilde|Uacute|Ugrave|Yacute|aacute|agrave|atilde|brvbar|ccedil|curren|divide|eacute|egrave|frac12|frac14|frac34|iacute|igrave|iquest|middot|ntilde|oacute|ograve|oslash|otilde|plusmn|uacute|ugrave|yacute|AElig|Acirc|Aring|Ecirc|Icirc|Ocirc|THORN|Ucirc|acirc|acute|aelig|aring|cedil|ecirc|icirc|iexcl|laquo|micro|ocirc|pound|raquo|szlig|thorn|times|ucirc|Auml|COPY|Euml|Iuml|Ouml|QUOT|Uuml|auml|cent|copy|euml|iuml|macr|nbsp|ordf|ordm|ouml|para|quot|sect|sup1|sup2|sup3|uuml|yuml|AMP|ETH|REG|amp|deg|eth|not|reg|shy|uml|yen|GT|LT|gt|lt)(?!;)([=a-zA-Z0-9]?)|&#([0-9]+)(;?)|&#[xX]([a-fA-F0-9]+)(;?)|&([0-9a-zA-Z]+)/g),
        (m = {
          aacute: "\xe1",
          Aacute: "\xc1",
          abreve: "ă",
          Abreve: "Ă",
          ac: "∾",
          acd: "∿",
          acE: "∾̳",
          acirc: "\xe2",
          Acirc: "\xc2",
          acute: "\xb4",
          acy: "а",
          Acy: "А",
          aelig: "\xe6",
          AElig: "\xc6",
          af: "⁡",
          afr: "\uD835\uDD1E",
          Afr: "\uD835\uDD04",
          agrave: "\xe0",
          Agrave: "\xc0",
          alefsym: "ℵ",
          aleph: "ℵ",
          alpha: "α",
          Alpha: "Α",
          amacr: "ā",
          Amacr: "Ā",
          amalg: "⨿",
          amp: "&",
          AMP: "&",
          and: "∧",
          And: "⩓",
          andand: "⩕",
          andd: "⩜",
          andslope: "⩘",
          andv: "⩚",
          ang: "∠",
          ange: "⦤",
          angle: "∠",
          angmsd: "∡",
          angmsdaa: "⦨",
          angmsdab: "⦩",
          angmsdac: "⦪",
          angmsdad: "⦫",
          angmsdae: "⦬",
          angmsdaf: "⦭",
          angmsdag: "⦮",
          angmsdah: "⦯",
          angrt: "∟",
          angrtvb: "⊾",
          angrtvbd: "⦝",
          angsph: "∢",
          angst: "\xc5",
          angzarr: "⍼",
          aogon: "ą",
          Aogon: "Ą",
          aopf: "\uD835\uDD52",
          Aopf: "\uD835\uDD38",
          ap: "≈",
          apacir: "⩯",
          ape: "≊",
          apE: "⩰",
          apid: "≋",
          apos: "'",
          ApplyFunction: "⁡",
          approx: "≈",
          approxeq: "≊",
          aring: "\xe5",
          Aring: "\xc5",
          ascr: "\uD835\uDCB6",
          Ascr: "\uD835\uDC9C",
          Assign: "≔",
          ast: "*",
          asymp: "≈",
          asympeq: "≍",
          atilde: "\xe3",
          Atilde: "\xc3",
          auml: "\xe4",
          Auml: "\xc4",
          awconint: "∳",
          awint: "⨑",
          backcong: "≌",
          backepsilon: "϶",
          backprime: "‵",
          backsim: "∽",
          backsimeq: "⋍",
          Backslash: "∖",
          Barv: "⫧",
          barvee: "⊽",
          barwed: "⌅",
          Barwed: "⌆",
          barwedge: "⌅",
          bbrk: "⎵",
          bbrktbrk: "⎶",
          bcong: "≌",
          bcy: "б",
          Bcy: "Б",
          bdquo: "„",
          becaus: "∵",
          because: "∵",
          Because: "∵",
          bemptyv: "⦰",
          bepsi: "϶",
          bernou: "ℬ",
          Bernoullis: "ℬ",
          beta: "β",
          Beta: "Β",
          beth: "ℶ",
          between: "≬",
          bfr: "\uD835\uDD1F",
          Bfr: "\uD835\uDD05",
          bigcap: "⋂",
          bigcirc: "◯",
          bigcup: "⋃",
          bigodot: "⨀",
          bigoplus: "⨁",
          bigotimes: "⨂",
          bigsqcup: "⨆",
          bigstar: "★",
          bigtriangledown: "▽",
          bigtriangleup: "△",
          biguplus: "⨄",
          bigvee: "⋁",
          bigwedge: "⋀",
          bkarow: "⤍",
          blacklozenge: "⧫",
          blacksquare: "▪",
          blacktriangle: "▴",
          blacktriangledown: "▾",
          blacktriangleleft: "◂",
          blacktriangleright: "▸",
          blank: "␣",
          blk12: "▒",
          blk14: "░",
          blk34: "▓",
          block: "█",
          bne: "=⃥",
          bnequiv: "≡⃥",
          bnot: "⌐",
          bNot: "⫭",
          bopf: "\uD835\uDD53",
          Bopf: "\uD835\uDD39",
          bot: "⊥",
          bottom: "⊥",
          bowtie: "⋈",
          boxbox: "⧉",
          boxdl: "┐",
          boxdL: "╕",
          boxDl: "╖",
          boxDL: "╗",
          boxdr: "┌",
          boxdR: "╒",
          boxDr: "╓",
          boxDR: "╔",
          boxh: "─",
          boxH: "═",
          boxhd: "┬",
          boxhD: "╥",
          boxHd: "╤",
          boxHD: "╦",
          boxhu: "┴",
          boxhU: "╨",
          boxHu: "╧",
          boxHU: "╩",
          boxminus: "⊟",
          boxplus: "⊞",
          boxtimes: "⊠",
          boxul: "┘",
          boxuL: "╛",
          boxUl: "╜",
          boxUL: "╝",
          boxur: "└",
          boxuR: "╘",
          boxUr: "╙",
          boxUR: "╚",
          boxv: "│",
          boxV: "║",
          boxvh: "┼",
          boxvH: "╪",
          boxVh: "╫",
          boxVH: "╬",
          boxvl: "┤",
          boxvL: "╡",
          boxVl: "╢",
          boxVL: "╣",
          boxvr: "├",
          boxvR: "╞",
          boxVr: "╟",
          boxVR: "╠",
          bprime: "‵",
          breve: "˘",
          Breve: "˘",
          brvbar: "\xa6",
          bscr: "\uD835\uDCB7",
          Bscr: "ℬ",
          bsemi: "⁏",
          bsim: "∽",
          bsime: "⋍",
          bsol: "\\",
          bsolb: "⧅",
          bsolhsub: "⟈",
          bull: "•",
          bullet: "•",
          bump: "≎",
          bumpe: "≏",
          bumpE: "⪮",
          bumpeq: "≏",
          Bumpeq: "≎",
          cacute: "ć",
          Cacute: "Ć",
          cap: "∩",
          Cap: "⋒",
          capand: "⩄",
          capbrcup: "⩉",
          capcap: "⩋",
          capcup: "⩇",
          capdot: "⩀",
          CapitalDifferentialD: "ⅅ",
          caps: "∩︀",
          caret: "⁁",
          caron: "ˇ",
          Cayleys: "ℭ",
          ccaps: "⩍",
          ccaron: "č",
          Ccaron: "Č",
          ccedil: "\xe7",
          Ccedil: "\xc7",
          ccirc: "ĉ",
          Ccirc: "Ĉ",
          Cconint: "∰",
          ccups: "⩌",
          ccupssm: "⩐",
          cdot: "ċ",
          Cdot: "Ċ",
          cedil: "\xb8",
          Cedilla: "\xb8",
          cemptyv: "⦲",
          cent: "\xa2",
          centerdot: "\xb7",
          CenterDot: "\xb7",
          cfr: "\uD835\uDD20",
          Cfr: "ℭ",
          chcy: "ч",
          CHcy: "Ч",
          check: "✓",
          checkmark: "✓",
          chi: "χ",
          Chi: "Χ",
          cir: "○",
          circ: "ˆ",
          circeq: "≗",
          circlearrowleft: "↺",
          circlearrowright: "↻",
          circledast: "⊛",
          circledcirc: "⊚",
          circleddash: "⊝",
          CircleDot: "⊙",
          circledR: "\xae",
          circledS: "Ⓢ",
          CircleMinus: "⊖",
          CirclePlus: "⊕",
          CircleTimes: "⊗",
          cire: "≗",
          cirE: "⧃",
          cirfnint: "⨐",
          cirmid: "⫯",
          cirscir: "⧂",
          ClockwiseContourIntegral: "∲",
          CloseCurlyDoubleQuote: "”",
          CloseCurlyQuote: "’",
          clubs: "♣",
          clubsuit: "♣",
          colon: ":",
          Colon: "∷",
          colone: "≔",
          Colone: "⩴",
          coloneq: "≔",
          comma: ",",
          commat: "@",
          comp: "∁",
          compfn: "∘",
          complement: "∁",
          complexes: "ℂ",
          cong: "≅",
          congdot: "⩭",
          Congruent: "≡",
          conint: "∮",
          Conint: "∯",
          ContourIntegral: "∮",
          copf: "\uD835\uDD54",
          Copf: "ℂ",
          coprod: "∐",
          Coproduct: "∐",
          copy: "\xa9",
          COPY: "\xa9",
          copysr: "℗",
          CounterClockwiseContourIntegral: "∳",
          crarr: "↵",
          cross: "✗",
          Cross: "⨯",
          cscr: "\uD835\uDCB8",
          Cscr: "\uD835\uDC9E",
          csub: "⫏",
          csube: "⫑",
          csup: "⫐",
          csupe: "⫒",
          ctdot: "⋯",
          cudarrl: "⤸",
          cudarrr: "⤵",
          cuepr: "⋞",
          cuesc: "⋟",
          cularr: "↶",
          cularrp: "⤽",
          cup: "∪",
          Cup: "⋓",
          cupbrcap: "⩈",
          cupcap: "⩆",
          CupCap: "≍",
          cupcup: "⩊",
          cupdot: "⊍",
          cupor: "⩅",
          cups: "∪︀",
          curarr: "↷",
          curarrm: "⤼",
          curlyeqprec: "⋞",
          curlyeqsucc: "⋟",
          curlyvee: "⋎",
          curlywedge: "⋏",
          curren: "\xa4",
          curvearrowleft: "↶",
          curvearrowright: "↷",
          cuvee: "⋎",
          cuwed: "⋏",
          cwconint: "∲",
          cwint: "∱",
          cylcty: "⌭",
          dagger: "†",
          Dagger: "‡",
          daleth: "ℸ",
          darr: "↓",
          dArr: "⇓",
          Darr: "↡",
          dash: "‐",
          dashv: "⊣",
          Dashv: "⫤",
          dbkarow: "⤏",
          dblac: "˝",
          dcaron: "ď",
          Dcaron: "Ď",
          dcy: "д",
          Dcy: "Д",
          dd: "ⅆ",
          DD: "ⅅ",
          ddagger: "‡",
          ddarr: "⇊",
          DDotrahd: "⤑",
          ddotseq: "⩷",
          deg: "\xb0",
          Del: "∇",
          delta: "δ",
          Delta: "Δ",
          demptyv: "⦱",
          dfisht: "⥿",
          dfr: "\uD835\uDD21",
          Dfr: "\uD835\uDD07",
          dHar: "⥥",
          dharl: "⇃",
          dharr: "⇂",
          DiacriticalAcute: "\xb4",
          DiacriticalDot: "˙",
          DiacriticalDoubleAcute: "˝",
          DiacriticalGrave: "`",
          DiacriticalTilde: "˜",
          diam: "⋄",
          diamond: "⋄",
          Diamond: "⋄",
          diamondsuit: "♦",
          diams: "♦",
          die: "\xa8",
          DifferentialD: "ⅆ",
          digamma: "ϝ",
          disin: "⋲",
          div: "\xf7",
          divide: "\xf7",
          divideontimes: "⋇",
          divonx: "⋇",
          djcy: "ђ",
          DJcy: "Ђ",
          dlcorn: "⌞",
          dlcrop: "⌍",
          dollar: "$",
          dopf: "\uD835\uDD55",
          Dopf: "\uD835\uDD3B",
          dot: "˙",
          Dot: "\xa8",
          DotDot: "⃜",
          doteq: "≐",
          doteqdot: "≑",
          DotEqual: "≐",
          dotminus: "∸",
          dotplus: "∔",
          dotsquare: "⊡",
          doublebarwedge: "⌆",
          DoubleContourIntegral: "∯",
          DoubleDot: "\xa8",
          DoubleDownArrow: "⇓",
          DoubleLeftArrow: "⇐",
          DoubleLeftRightArrow: "⇔",
          DoubleLeftTee: "⫤",
          DoubleLongLeftArrow: "⟸",
          DoubleLongLeftRightArrow: "⟺",
          DoubleLongRightArrow: "⟹",
          DoubleRightArrow: "⇒",
          DoubleRightTee: "⊨",
          DoubleUpArrow: "⇑",
          DoubleUpDownArrow: "⇕",
          DoubleVerticalBar: "∥",
          downarrow: "↓",
          Downarrow: "⇓",
          DownArrow: "↓",
          DownArrowBar: "⤓",
          DownArrowUpArrow: "⇵",
          DownBreve: "̑",
          downdownarrows: "⇊",
          downharpoonleft: "⇃",
          downharpoonright: "⇂",
          DownLeftRightVector: "⥐",
          DownLeftTeeVector: "⥞",
          DownLeftVector: "↽",
          DownLeftVectorBar: "⥖",
          DownRightTeeVector: "⥟",
          DownRightVector: "⇁",
          DownRightVectorBar: "⥗",
          DownTee: "⊤",
          DownTeeArrow: "↧",
          drbkarow: "⤐",
          drcorn: "⌟",
          drcrop: "⌌",
          dscr: "\uD835\uDCB9",
          Dscr: "\uD835\uDC9F",
          dscy: "ѕ",
          DScy: "Ѕ",
          dsol: "⧶",
          dstrok: "đ",
          Dstrok: "Đ",
          dtdot: "⋱",
          dtri: "▿",
          dtrif: "▾",
          duarr: "⇵",
          duhar: "⥯",
          dwangle: "⦦",
          dzcy: "џ",
          DZcy: "Џ",
          dzigrarr: "⟿",
          eacute: "\xe9",
          Eacute: "\xc9",
          easter: "⩮",
          ecaron: "ě",
          Ecaron: "Ě",
          ecir: "≖",
          ecirc: "\xea",
          Ecirc: "\xca",
          ecolon: "≕",
          ecy: "э",
          Ecy: "Э",
          eDDot: "⩷",
          edot: "ė",
          eDot: "≑",
          Edot: "Ė",
          ee: "ⅇ",
          efDot: "≒",
          efr: "\uD835\uDD22",
          Efr: "\uD835\uDD08",
          eg: "⪚",
          egrave: "\xe8",
          Egrave: "\xc8",
          egs: "⪖",
          egsdot: "⪘",
          el: "⪙",
          Element: "∈",
          elinters: "⏧",
          ell: "ℓ",
          els: "⪕",
          elsdot: "⪗",
          emacr: "ē",
          Emacr: "Ē",
          empty: "∅",
          emptyset: "∅",
          EmptySmallSquare: "◻",
          emptyv: "∅",
          EmptyVerySmallSquare: "▫",
          emsp: " ",
          emsp13: " ",
          emsp14: " ",
          eng: "ŋ",
          ENG: "Ŋ",
          ensp: " ",
          eogon: "ę",
          Eogon: "Ę",
          eopf: "\uD835\uDD56",
          Eopf: "\uD835\uDD3C",
          epar: "⋕",
          eparsl: "⧣",
          eplus: "⩱",
          epsi: "ε",
          epsilon: "ε",
          Epsilon: "Ε",
          epsiv: "ϵ",
          eqcirc: "≖",
          eqcolon: "≕",
          eqsim: "≂",
          eqslantgtr: "⪖",
          eqslantless: "⪕",
          Equal: "⩵",
          equals: "=",
          EqualTilde: "≂",
          equest: "≟",
          Equilibrium: "⇌",
          equiv: "≡",
          equivDD: "⩸",
          eqvparsl: "⧥",
          erarr: "⥱",
          erDot: "≓",
          escr: "ℯ",
          Escr: "ℰ",
          esdot: "≐",
          esim: "≂",
          Esim: "⩳",
          eta: "η",
          Eta: "Η",
          eth: "\xf0",
          ETH: "\xd0",
          euml: "\xeb",
          Euml: "\xcb",
          euro: "€",
          excl: "!",
          exist: "∃",
          Exists: "∃",
          expectation: "ℰ",
          exponentiale: "ⅇ",
          ExponentialE: "ⅇ",
          fallingdotseq: "≒",
          fcy: "ф",
          Fcy: "Ф",
          female: "♀",
          ffilig: "ﬃ",
          fflig: "ﬀ",
          ffllig: "ﬄ",
          ffr: "\uD835\uDD23",
          Ffr: "\uD835\uDD09",
          filig: "ﬁ",
          FilledSmallSquare: "◼",
          FilledVerySmallSquare: "▪",
          fjlig: "fj",
          flat: "♭",
          fllig: "ﬂ",
          fltns: "▱",
          fnof: "ƒ",
          fopf: "\uD835\uDD57",
          Fopf: "\uD835\uDD3D",
          forall: "∀",
          ForAll: "∀",
          fork: "⋔",
          forkv: "⫙",
          Fouriertrf: "ℱ",
          fpartint: "⨍",
          frac12: "\xbd",
          frac13: "⅓",
          frac14: "\xbc",
          frac15: "⅕",
          frac16: "⅙",
          frac18: "⅛",
          frac23: "⅔",
          frac25: "⅖",
          frac34: "\xbe",
          frac35: "⅗",
          frac38: "⅜",
          frac45: "⅘",
          frac56: "⅚",
          frac58: "⅝",
          frac78: "⅞",
          frasl: "⁄",
          frown: "⌢",
          fscr: "\uD835\uDCBB",
          Fscr: "ℱ",
          gacute: "ǵ",
          gamma: "γ",
          Gamma: "Γ",
          gammad: "ϝ",
          Gammad: "Ϝ",
          gap: "⪆",
          gbreve: "ğ",
          Gbreve: "Ğ",
          Gcedil: "Ģ",
          gcirc: "ĝ",
          Gcirc: "Ĝ",
          gcy: "г",
          Gcy: "Г",
          gdot: "ġ",
          Gdot: "Ġ",
          ge: "≥",
          gE: "≧",
          gel: "⋛",
          gEl: "⪌",
          geq: "≥",
          geqq: "≧",
          geqslant: "⩾",
          ges: "⩾",
          gescc: "⪩",
          gesdot: "⪀",
          gesdoto: "⪂",
          gesdotol: "⪄",
          gesl: "⋛︀",
          gesles: "⪔",
          gfr: "\uD835\uDD24",
          Gfr: "\uD835\uDD0A",
          gg: "≫",
          Gg: "⋙",
          ggg: "⋙",
          gimel: "ℷ",
          gjcy: "ѓ",
          GJcy: "Ѓ",
          gl: "≷",
          gla: "⪥",
          glE: "⪒",
          glj: "⪤",
          gnap: "⪊",
          gnapprox: "⪊",
          gne: "⪈",
          gnE: "≩",
          gneq: "⪈",
          gneqq: "≩",
          gnsim: "⋧",
          gopf: "\uD835\uDD58",
          Gopf: "\uD835\uDD3E",
          grave: "`",
          GreaterEqual: "≥",
          GreaterEqualLess: "⋛",
          GreaterFullEqual: "≧",
          GreaterGreater: "⪢",
          GreaterLess: "≷",
          GreaterSlantEqual: "⩾",
          GreaterTilde: "≳",
          gscr: "ℊ",
          Gscr: "\uD835\uDCA2",
          gsim: "≳",
          gsime: "⪎",
          gsiml: "⪐",
          gt: ">",
          Gt: "≫",
          GT: ">",
          gtcc: "⪧",
          gtcir: "⩺",
          gtdot: "⋗",
          gtlPar: "⦕",
          gtquest: "⩼",
          gtrapprox: "⪆",
          gtrarr: "⥸",
          gtrdot: "⋗",
          gtreqless: "⋛",
          gtreqqless: "⪌",
          gtrless: "≷",
          gtrsim: "≳",
          gvertneqq: "≩︀",
          gvnE: "≩︀",
          Hacek: "ˇ",
          hairsp: " ",
          half: "\xbd",
          hamilt: "ℋ",
          hardcy: "ъ",
          HARDcy: "Ъ",
          harr: "↔",
          hArr: "⇔",
          harrcir: "⥈",
          harrw: "↭",
          Hat: "^",
          hbar: "ℏ",
          hcirc: "ĥ",
          Hcirc: "Ĥ",
          hearts: "♥",
          heartsuit: "♥",
          hellip: "…",
          hercon: "⊹",
          hfr: "\uD835\uDD25",
          Hfr: "ℌ",
          HilbertSpace: "ℋ",
          hksearow: "⤥",
          hkswarow: "⤦",
          hoarr: "⇿",
          homtht: "∻",
          hookleftarrow: "↩",
          hookrightarrow: "↪",
          hopf: "\uD835\uDD59",
          Hopf: "ℍ",
          horbar: "―",
          HorizontalLine: "─",
          hscr: "\uD835\uDCBD",
          Hscr: "ℋ",
          hslash: "ℏ",
          hstrok: "ħ",
          Hstrok: "Ħ",
          HumpDownHump: "≎",
          HumpEqual: "≏",
          hybull: "⁃",
          hyphen: "‐",
          iacute: "\xed",
          Iacute: "\xcd",
          ic: "⁣",
          icirc: "\xee",
          Icirc: "\xce",
          icy: "и",
          Icy: "И",
          Idot: "İ",
          iecy: "е",
          IEcy: "Е",
          iexcl: "\xa1",
          iff: "⇔",
          ifr: "\uD835\uDD26",
          Ifr: "ℑ",
          igrave: "\xec",
          Igrave: "\xcc",
          ii: "ⅈ",
          iiiint: "⨌",
          iiint: "∭",
          iinfin: "⧜",
          iiota: "℩",
          ijlig: "ĳ",
          IJlig: "Ĳ",
          Im: "ℑ",
          imacr: "ī",
          Imacr: "Ī",
          image: "ℑ",
          ImaginaryI: "ⅈ",
          imagline: "ℐ",
          imagpart: "ℑ",
          imath: "ı",
          imof: "⊷",
          imped: "Ƶ",
          Implies: "⇒",
          in: "∈",
          incare: "℅",
          infin: "∞",
          infintie: "⧝",
          inodot: "ı",
          int: "∫",
          Int: "∬",
          intcal: "⊺",
          integers: "ℤ",
          Integral: "∫",
          intercal: "⊺",
          Intersection: "⋂",
          intlarhk: "⨗",
          intprod: "⨼",
          InvisibleComma: "⁣",
          InvisibleTimes: "⁢",
          iocy: "ё",
          IOcy: "Ё",
          iogon: "į",
          Iogon: "Į",
          iopf: "\uD835\uDD5A",
          Iopf: "\uD835\uDD40",
          iota: "ι",
          Iota: "Ι",
          iprod: "⨼",
          iquest: "\xbf",
          iscr: "\uD835\uDCBE",
          Iscr: "ℐ",
          isin: "∈",
          isindot: "⋵",
          isinE: "⋹",
          isins: "⋴",
          isinsv: "⋳",
          isinv: "∈",
          it: "⁢",
          itilde: "ĩ",
          Itilde: "Ĩ",
          iukcy: "і",
          Iukcy: "І",
          iuml: "\xef",
          Iuml: "\xcf",
          jcirc: "ĵ",
          Jcirc: "Ĵ",
          jcy: "й",
          Jcy: "Й",
          jfr: "\uD835\uDD27",
          Jfr: "\uD835\uDD0D",
          jmath: "ȷ",
          jopf: "\uD835\uDD5B",
          Jopf: "\uD835\uDD41",
          jscr: "\uD835\uDCBF",
          Jscr: "\uD835\uDCA5",
          jsercy: "ј",
          Jsercy: "Ј",
          jukcy: "є",
          Jukcy: "Є",
          kappa: "κ",
          Kappa: "Κ",
          kappav: "ϰ",
          kcedil: "ķ",
          Kcedil: "Ķ",
          kcy: "к",
          Kcy: "К",
          kfr: "\uD835\uDD28",
          Kfr: "\uD835\uDD0E",
          kgreen: "ĸ",
          khcy: "х",
          KHcy: "Х",
          kjcy: "ќ",
          KJcy: "Ќ",
          kopf: "\uD835\uDD5C",
          Kopf: "\uD835\uDD42",
          kscr: "\uD835\uDCC0",
          Kscr: "\uD835\uDCA6",
          lAarr: "⇚",
          lacute: "ĺ",
          Lacute: "Ĺ",
          laemptyv: "⦴",
          lagran: "ℒ",
          lambda: "λ",
          Lambda: "Λ",
          lang: "⟨",
          Lang: "⟪",
          langd: "⦑",
          langle: "⟨",
          lap: "⪅",
          Laplacetrf: "ℒ",
          laquo: "\xab",
          larr: "←",
          lArr: "⇐",
          Larr: "↞",
          larrb: "⇤",
          larrbfs: "⤟",
          larrfs: "⤝",
          larrhk: "↩",
          larrlp: "↫",
          larrpl: "⤹",
          larrsim: "⥳",
          larrtl: "↢",
          lat: "⪫",
          latail: "⤙",
          lAtail: "⤛",
          late: "⪭",
          lates: "⪭︀",
          lbarr: "⤌",
          lBarr: "⤎",
          lbbrk: "❲",
          lbrace: "{",
          lbrack: "[",
          lbrke: "⦋",
          lbrksld: "⦏",
          lbrkslu: "⦍",
          lcaron: "ľ",
          Lcaron: "Ľ",
          lcedil: "ļ",
          Lcedil: "Ļ",
          lceil: "⌈",
          lcub: "{",
          lcy: "л",
          Lcy: "Л",
          ldca: "⤶",
          ldquo: "“",
          ldquor: "„",
          ldrdhar: "⥧",
          ldrushar: "⥋",
          ldsh: "↲",
          le: "≤",
          lE: "≦",
          LeftAngleBracket: "⟨",
          leftarrow: "←",
          Leftarrow: "⇐",
          LeftArrow: "←",
          LeftArrowBar: "⇤",
          LeftArrowRightArrow: "⇆",
          leftarrowtail: "↢",
          LeftCeiling: "⌈",
          LeftDoubleBracket: "⟦",
          LeftDownTeeVector: "⥡",
          LeftDownVector: "⇃",
          LeftDownVectorBar: "⥙",
          LeftFloor: "⌊",
          leftharpoondown: "↽",
          leftharpoonup: "↼",
          leftleftarrows: "⇇",
          leftrightarrow: "↔",
          Leftrightarrow: "⇔",
          LeftRightArrow: "↔",
          leftrightarrows: "⇆",
          leftrightharpoons: "⇋",
          leftrightsquigarrow: "↭",
          LeftRightVector: "⥎",
          LeftTee: "⊣",
          LeftTeeArrow: "↤",
          LeftTeeVector: "⥚",
          leftthreetimes: "⋋",
          LeftTriangle: "⊲",
          LeftTriangleBar: "⧏",
          LeftTriangleEqual: "⊴",
          LeftUpDownVector: "⥑",
          LeftUpTeeVector: "⥠",
          LeftUpVector: "↿",
          LeftUpVectorBar: "⥘",
          LeftVector: "↼",
          LeftVectorBar: "⥒",
          leg: "⋚",
          lEg: "⪋",
          leq: "≤",
          leqq: "≦",
          leqslant: "⩽",
          les: "⩽",
          lescc: "⪨",
          lesdot: "⩿",
          lesdoto: "⪁",
          lesdotor: "⪃",
          lesg: "⋚︀",
          lesges: "⪓",
          lessapprox: "⪅",
          lessdot: "⋖",
          lesseqgtr: "⋚",
          lesseqqgtr: "⪋",
          LessEqualGreater: "⋚",
          LessFullEqual: "≦",
          LessGreater: "≶",
          lessgtr: "≶",
          LessLess: "⪡",
          lesssim: "≲",
          LessSlantEqual: "⩽",
          LessTilde: "≲",
          lfisht: "⥼",
          lfloor: "⌊",
          lfr: "\uD835\uDD29",
          Lfr: "\uD835\uDD0F",
          lg: "≶",
          lgE: "⪑",
          lHar: "⥢",
          lhard: "↽",
          lharu: "↼",
          lharul: "⥪",
          lhblk: "▄",
          ljcy: "љ",
          LJcy: "Љ",
          ll: "≪",
          Ll: "⋘",
          llarr: "⇇",
          llcorner: "⌞",
          Lleftarrow: "⇚",
          llhard: "⥫",
          lltri: "◺",
          lmidot: "ŀ",
          Lmidot: "Ŀ",
          lmoust: "⎰",
          lmoustache: "⎰",
          lnap: "⪉",
          lnapprox: "⪉",
          lne: "⪇",
          lnE: "≨",
          lneq: "⪇",
          lneqq: "≨",
          lnsim: "⋦",
          loang: "⟬",
          loarr: "⇽",
          lobrk: "⟦",
          longleftarrow: "⟵",
          Longleftarrow: "⟸",
          LongLeftArrow: "⟵",
          longleftrightarrow: "⟷",
          Longleftrightarrow: "⟺",
          LongLeftRightArrow: "⟷",
          longmapsto: "⟼",
          longrightarrow: "⟶",
          Longrightarrow: "⟹",
          LongRightArrow: "⟶",
          looparrowleft: "↫",
          looparrowright: "↬",
          lopar: "⦅",
          lopf: "\uD835\uDD5D",
          Lopf: "\uD835\uDD43",
          loplus: "⨭",
          lotimes: "⨴",
          lowast: "∗",
          lowbar: "_",
          LowerLeftArrow: "↙",
          LowerRightArrow: "↘",
          loz: "◊",
          lozenge: "◊",
          lozf: "⧫",
          lpar: "(",
          lparlt: "⦓",
          lrarr: "⇆",
          lrcorner: "⌟",
          lrhar: "⇋",
          lrhard: "⥭",
          lrm: "‎",
          lrtri: "⊿",
          lsaquo: "‹",
          lscr: "\uD835\uDCC1",
          Lscr: "ℒ",
          lsh: "↰",
          Lsh: "↰",
          lsim: "≲",
          lsime: "⪍",
          lsimg: "⪏",
          lsqb: "[",
          lsquo: "‘",
          lsquor: "‚",
          lstrok: "ł",
          Lstrok: "Ł",
          lt: "<",
          Lt: "≪",
          LT: "<",
          ltcc: "⪦",
          ltcir: "⩹",
          ltdot: "⋖",
          lthree: "⋋",
          ltimes: "⋉",
          ltlarr: "⥶",
          ltquest: "⩻",
          ltri: "◃",
          ltrie: "⊴",
          ltrif: "◂",
          ltrPar: "⦖",
          lurdshar: "⥊",
          luruhar: "⥦",
          lvertneqq: "≨︀",
          lvnE: "≨︀",
          macr: "\xaf",
          male: "♂",
          malt: "✠",
          maltese: "✠",
          map: "↦",
          Map: "⤅",
          mapsto: "↦",
          mapstodown: "↧",
          mapstoleft: "↤",
          mapstoup: "↥",
          marker: "▮",
          mcomma: "⨩",
          mcy: "м",
          Mcy: "М",
          mdash: "—",
          mDDot: "∺",
          measuredangle: "∡",
          MediumSpace: " ",
          Mellintrf: "ℳ",
          mfr: "\uD835\uDD2A",
          Mfr: "\uD835\uDD10",
          mho: "℧",
          micro: "\xb5",
          mid: "∣",
          midast: "*",
          midcir: "⫰",
          middot: "\xb7",
          minus: "−",
          minusb: "⊟",
          minusd: "∸",
          minusdu: "⨪",
          MinusPlus: "∓",
          mlcp: "⫛",
          mldr: "…",
          mnplus: "∓",
          models: "⊧",
          mopf: "\uD835\uDD5E",
          Mopf: "\uD835\uDD44",
          mp: "∓",
          mscr: "\uD835\uDCC2",
          Mscr: "ℳ",
          mstpos: "∾",
          mu: "μ",
          Mu: "Μ",
          multimap: "⊸",
          mumap: "⊸",
          nabla: "∇",
          nacute: "ń",
          Nacute: "Ń",
          nang: "∠⃒",
          nap: "≉",
          napE: "⩰̸",
          napid: "≋̸",
          napos: "ŉ",
          napprox: "≉",
          natur: "♮",
          natural: "♮",
          naturals: "ℕ",
          nbsp: "\xa0",
          nbump: "≎̸",
          nbumpe: "≏̸",
          ncap: "⩃",
          ncaron: "ň",
          Ncaron: "Ň",
          ncedil: "ņ",
          Ncedil: "Ņ",
          ncong: "≇",
          ncongdot: "⩭̸",
          ncup: "⩂",
          ncy: "н",
          Ncy: "Н",
          ndash: "–",
          ne: "≠",
          nearhk: "⤤",
          nearr: "↗",
          neArr: "⇗",
          nearrow: "↗",
          nedot: "≐̸",
          NegativeMediumSpace: "​",
          NegativeThickSpace: "​",
          NegativeThinSpace: "​",
          NegativeVeryThinSpace: "​",
          nequiv: "≢",
          nesear: "⤨",
          nesim: "≂̸",
          NestedGreaterGreater: "≫",
          NestedLessLess: "≪",
          NewLine: "\n",
          nexist: "∄",
          nexists: "∄",
          nfr: "\uD835\uDD2B",
          Nfr: "\uD835\uDD11",
          nge: "≱",
          ngE: "≧̸",
          ngeq: "≱",
          ngeqq: "≧̸",
          ngeqslant: "⩾̸",
          nges: "⩾̸",
          nGg: "⋙̸",
          ngsim: "≵",
          ngt: "≯",
          nGt: "≫⃒",
          ngtr: "≯",
          nGtv: "≫̸",
          nharr: "↮",
          nhArr: "⇎",
          nhpar: "⫲",
          ni: "∋",
          nis: "⋼",
          nisd: "⋺",
          niv: "∋",
          njcy: "њ",
          NJcy: "Њ",
          nlarr: "↚",
          nlArr: "⇍",
          nldr: "‥",
          nle: "≰",
          nlE: "≦̸",
          nleftarrow: "↚",
          nLeftarrow: "⇍",
          nleftrightarrow: "↮",
          nLeftrightarrow: "⇎",
          nleq: "≰",
          nleqq: "≦̸",
          nleqslant: "⩽̸",
          nles: "⩽̸",
          nless: "≮",
          nLl: "⋘̸",
          nlsim: "≴",
          nlt: "≮",
          nLt: "≪⃒",
          nltri: "⋪",
          nltrie: "⋬",
          nLtv: "≪̸",
          nmid: "∤",
          NoBreak: "⁠",
          NonBreakingSpace: "\xa0",
          nopf: "\uD835\uDD5F",
          Nopf: "ℕ",
          not: "\xac",
          Not: "⫬",
          NotCongruent: "≢",
          NotCupCap: "≭",
          NotDoubleVerticalBar: "∦",
          NotElement: "∉",
          NotEqual: "≠",
          NotEqualTilde: "≂̸",
          NotExists: "∄",
          NotGreater: "≯",
          NotGreaterEqual: "≱",
          NotGreaterFullEqual: "≧̸",
          NotGreaterGreater: "≫̸",
          NotGreaterLess: "≹",
          NotGreaterSlantEqual: "⩾̸",
          NotGreaterTilde: "≵",
          NotHumpDownHump: "≎̸",
          NotHumpEqual: "≏̸",
          notin: "∉",
          notindot: "⋵̸",
          notinE: "⋹̸",
          notinva: "∉",
          notinvb: "⋷",
          notinvc: "⋶",
          NotLeftTriangle: "⋪",
          NotLeftTriangleBar: "⧏̸",
          NotLeftTriangleEqual: "⋬",
          NotLess: "≮",
          NotLessEqual: "≰",
          NotLessGreater: "≸",
          NotLessLess: "≪̸",
          NotLessSlantEqual: "⩽̸",
          NotLessTilde: "≴",
          NotNestedGreaterGreater: "⪢̸",
          NotNestedLessLess: "⪡̸",
          notni: "∌",
          notniva: "∌",
          notnivb: "⋾",
          notnivc: "⋽",
          NotPrecedes: "⊀",
          NotPrecedesEqual: "⪯̸",
          NotPrecedesSlantEqual: "⋠",
          NotReverseElement: "∌",
          NotRightTriangle: "⋫",
          NotRightTriangleBar: "⧐̸",
          NotRightTriangleEqual: "⋭",
          NotSquareSubset: "⊏̸",
          NotSquareSubsetEqual: "⋢",
          NotSquareSuperset: "⊐̸",
          NotSquareSupersetEqual: "⋣",
          NotSubset: "⊂⃒",
          NotSubsetEqual: "⊈",
          NotSucceeds: "⊁",
          NotSucceedsEqual: "⪰̸",
          NotSucceedsSlantEqual: "⋡",
          NotSucceedsTilde: "≿̸",
          NotSuperset: "⊃⃒",
          NotSupersetEqual: "⊉",
          NotTilde: "≁",
          NotTildeEqual: "≄",
          NotTildeFullEqual: "≇",
          NotTildeTilde: "≉",
          NotVerticalBar: "∤",
          npar: "∦",
          nparallel: "∦",
          nparsl: "⫽⃥",
          npart: "∂̸",
          npolint: "⨔",
          npr: "⊀",
          nprcue: "⋠",
          npre: "⪯̸",
          nprec: "⊀",
          npreceq: "⪯̸",
          nrarr: "↛",
          nrArr: "⇏",
          nrarrc: "⤳̸",
          nrarrw: "↝̸",
          nrightarrow: "↛",
          nRightarrow: "⇏",
          nrtri: "⋫",
          nrtrie: "⋭",
          nsc: "⊁",
          nsccue: "⋡",
          nsce: "⪰̸",
          nscr: "\uD835\uDCC3",
          Nscr: "\uD835\uDCA9",
          nshortmid: "∤",
          nshortparallel: "∦",
          nsim: "≁",
          nsime: "≄",
          nsimeq: "≄",
          nsmid: "∤",
          nspar: "∦",
          nsqsube: "⋢",
          nsqsupe: "⋣",
          nsub: "⊄",
          nsube: "⊈",
          nsubE: "⫅̸",
          nsubset: "⊂⃒",
          nsubseteq: "⊈",
          nsubseteqq: "⫅̸",
          nsucc: "⊁",
          nsucceq: "⪰̸",
          nsup: "⊅",
          nsupe: "⊉",
          nsupE: "⫆̸",
          nsupset: "⊃⃒",
          nsupseteq: "⊉",
          nsupseteqq: "⫆̸",
          ntgl: "≹",
          ntilde: "\xf1",
          Ntilde: "\xd1",
          ntlg: "≸",
          ntriangleleft: "⋪",
          ntrianglelefteq: "⋬",
          ntriangleright: "⋫",
          ntrianglerighteq: "⋭",
          nu: "ν",
          Nu: "Ν",
          num: "#",
          numero: "№",
          numsp: " ",
          nvap: "≍⃒",
          nvdash: "⊬",
          nvDash: "⊭",
          nVdash: "⊮",
          nVDash: "⊯",
          nvge: "≥⃒",
          nvgt: ">⃒",
          nvHarr: "⤄",
          nvinfin: "⧞",
          nvlArr: "⤂",
          nvle: "≤⃒",
          nvlt: "<⃒",
          nvltrie: "⊴⃒",
          nvrArr: "⤃",
          nvrtrie: "⊵⃒",
          nvsim: "∼⃒",
          nwarhk: "⤣",
          nwarr: "↖",
          nwArr: "⇖",
          nwarrow: "↖",
          nwnear: "⤧",
          oacute: "\xf3",
          Oacute: "\xd3",
          oast: "⊛",
          ocir: "⊚",
          ocirc: "\xf4",
          Ocirc: "\xd4",
          ocy: "о",
          Ocy: "О",
          odash: "⊝",
          odblac: "ő",
          Odblac: "Ő",
          odiv: "⨸",
          odot: "⊙",
          odsold: "⦼",
          oelig: "œ",
          OElig: "Œ",
          ofcir: "⦿",
          ofr: "\uD835\uDD2C",
          Ofr: "\uD835\uDD12",
          ogon: "˛",
          ograve: "\xf2",
          Ograve: "\xd2",
          ogt: "⧁",
          ohbar: "⦵",
          ohm: "Ω",
          oint: "∮",
          olarr: "↺",
          olcir: "⦾",
          olcross: "⦻",
          oline: "‾",
          olt: "⧀",
          omacr: "ō",
          Omacr: "Ō",
          omega: "ω",
          Omega: "Ω",
          omicron: "ο",
          Omicron: "Ο",
          omid: "⦶",
          ominus: "⊖",
          oopf: "\uD835\uDD60",
          Oopf: "\uD835\uDD46",
          opar: "⦷",
          OpenCurlyDoubleQuote: "“",
          OpenCurlyQuote: "‘",
          operp: "⦹",
          oplus: "⊕",
          or: "∨",
          Or: "⩔",
          orarr: "↻",
          ord: "⩝",
          order: "ℴ",
          orderof: "ℴ",
          ordf: "\xaa",
          ordm: "\xba",
          origof: "⊶",
          oror: "⩖",
          orslope: "⩗",
          orv: "⩛",
          oS: "Ⓢ",
          oscr: "ℴ",
          Oscr: "\uD835\uDCAA",
          oslash: "\xf8",
          Oslash: "\xd8",
          osol: "⊘",
          otilde: "\xf5",
          Otilde: "\xd5",
          otimes: "⊗",
          Otimes: "⨷",
          otimesas: "⨶",
          ouml: "\xf6",
          Ouml: "\xd6",
          ovbar: "⌽",
          OverBar: "‾",
          OverBrace: "⏞",
          OverBracket: "⎴",
          OverParenthesis: "⏜",
          par: "∥",
          para: "\xb6",
          parallel: "∥",
          parsim: "⫳",
          parsl: "⫽",
          part: "∂",
          PartialD: "∂",
          pcy: "п",
          Pcy: "П",
          percnt: "%",
          period: ".",
          permil: "‰",
          perp: "⊥",
          pertenk: "‱",
          pfr: "\uD835\uDD2D",
          Pfr: "\uD835\uDD13",
          phi: "φ",
          Phi: "Φ",
          phiv: "ϕ",
          phmmat: "ℳ",
          phone: "☎",
          pi: "π",
          Pi: "Π",
          pitchfork: "⋔",
          piv: "ϖ",
          planck: "ℏ",
          planckh: "ℎ",
          plankv: "ℏ",
          plus: "+",
          plusacir: "⨣",
          plusb: "⊞",
          pluscir: "⨢",
          plusdo: "∔",
          plusdu: "⨥",
          pluse: "⩲",
          PlusMinus: "\xb1",
          plusmn: "\xb1",
          plussim: "⨦",
          plustwo: "⨧",
          pm: "\xb1",
          Poincareplane: "ℌ",
          pointint: "⨕",
          popf: "\uD835\uDD61",
          Popf: "ℙ",
          pound: "\xa3",
          pr: "≺",
          Pr: "⪻",
          prap: "⪷",
          prcue: "≼",
          pre: "⪯",
          prE: "⪳",
          prec: "≺",
          precapprox: "⪷",
          preccurlyeq: "≼",
          Precedes: "≺",
          PrecedesEqual: "⪯",
          PrecedesSlantEqual: "≼",
          PrecedesTilde: "≾",
          preceq: "⪯",
          precnapprox: "⪹",
          precneqq: "⪵",
          precnsim: "⋨",
          precsim: "≾",
          prime: "′",
          Prime: "″",
          primes: "ℙ",
          prnap: "⪹",
          prnE: "⪵",
          prnsim: "⋨",
          prod: "∏",
          Product: "∏",
          profalar: "⌮",
          profline: "⌒",
          profsurf: "⌓",
          prop: "∝",
          Proportion: "∷",
          Proportional: "∝",
          propto: "∝",
          prsim: "≾",
          prurel: "⊰",
          pscr: "\uD835\uDCC5",
          Pscr: "\uD835\uDCAB",
          psi: "ψ",
          Psi: "Ψ",
          puncsp: " ",
          qfr: "\uD835\uDD2E",
          Qfr: "\uD835\uDD14",
          qint: "⨌",
          qopf: "\uD835\uDD62",
          Qopf: "ℚ",
          qprime: "⁗",
          qscr: "\uD835\uDCC6",
          Qscr: "\uD835\uDCAC",
          quaternions: "ℍ",
          quatint: "⨖",
          quest: "?",
          questeq: "≟",
          quot: '"',
          QUOT: '"',
          rAarr: "⇛",
          race: "∽̱",
          racute: "ŕ",
          Racute: "Ŕ",
          radic: "√",
          raemptyv: "⦳",
          rang: "⟩",
          Rang: "⟫",
          rangd: "⦒",
          range: "⦥",
          rangle: "⟩",
          raquo: "\xbb",
          rarr: "→",
          rArr: "⇒",
          Rarr: "↠",
          rarrap: "⥵",
          rarrb: "⇥",
          rarrbfs: "⤠",
          rarrc: "⤳",
          rarrfs: "⤞",
          rarrhk: "↪",
          rarrlp: "↬",
          rarrpl: "⥅",
          rarrsim: "⥴",
          rarrtl: "↣",
          Rarrtl: "⤖",
          rarrw: "↝",
          ratail: "⤚",
          rAtail: "⤜",
          ratio: "∶",
          rationals: "ℚ",
          rbarr: "⤍",
          rBarr: "⤏",
          RBarr: "⤐",
          rbbrk: "❳",
          rbrace: "}",
          rbrack: "]",
          rbrke: "⦌",
          rbrksld: "⦎",
          rbrkslu: "⦐",
          rcaron: "ř",
          Rcaron: "Ř",
          rcedil: "ŗ",
          Rcedil: "Ŗ",
          rceil: "⌉",
          rcub: "}",
          rcy: "р",
          Rcy: "Р",
          rdca: "⤷",
          rdldhar: "⥩",
          rdquo: "”",
          rdquor: "”",
          rdsh: "↳",
          Re: "ℜ",
          real: "ℜ",
          realine: "ℛ",
          realpart: "ℜ",
          reals: "ℝ",
          rect: "▭",
          reg: "\xae",
          REG: "\xae",
          ReverseElement: "∋",
          ReverseEquilibrium: "⇋",
          ReverseUpEquilibrium: "⥯",
          rfisht: "⥽",
          rfloor: "⌋",
          rfr: "\uD835\uDD2F",
          Rfr: "ℜ",
          rHar: "⥤",
          rhard: "⇁",
          rharu: "⇀",
          rharul: "⥬",
          rho: "ρ",
          Rho: "Ρ",
          rhov: "ϱ",
          RightAngleBracket: "⟩",
          rightarrow: "→",
          Rightarrow: "⇒",
          RightArrow: "→",
          RightArrowBar: "⇥",
          RightArrowLeftArrow: "⇄",
          rightarrowtail: "↣",
          RightCeiling: "⌉",
          RightDoubleBracket: "⟧",
          RightDownTeeVector: "⥝",
          RightDownVector: "⇂",
          RightDownVectorBar: "⥕",
          RightFloor: "⌋",
          rightharpoondown: "⇁",
          rightharpoonup: "⇀",
          rightleftarrows: "⇄",
          rightleftharpoons: "⇌",
          rightrightarrows: "⇉",
          rightsquigarrow: "↝",
          RightTee: "⊢",
          RightTeeArrow: "↦",
          RightTeeVector: "⥛",
          rightthreetimes: "⋌",
          RightTriangle: "⊳",
          RightTriangleBar: "⧐",
          RightTriangleEqual: "⊵",
          RightUpDownVector: "⥏",
          RightUpTeeVector: "⥜",
          RightUpVector: "↾",
          RightUpVectorBar: "⥔",
          RightVector: "⇀",
          RightVectorBar: "⥓",
          ring: "˚",
          risingdotseq: "≓",
          rlarr: "⇄",
          rlhar: "⇌",
          rlm: "‏",
          rmoust: "⎱",
          rmoustache: "⎱",
          rnmid: "⫮",
          roang: "⟭",
          roarr: "⇾",
          robrk: "⟧",
          ropar: "⦆",
          ropf: "\uD835\uDD63",
          Ropf: "ℝ",
          roplus: "⨮",
          rotimes: "⨵",
          RoundImplies: "⥰",
          rpar: ")",
          rpargt: "⦔",
          rppolint: "⨒",
          rrarr: "⇉",
          Rrightarrow: "⇛",
          rsaquo: "›",
          rscr: "\uD835\uDCC7",
          Rscr: "ℛ",
          rsh: "↱",
          Rsh: "↱",
          rsqb: "]",
          rsquo: "’",
          rsquor: "’",
          rthree: "⋌",
          rtimes: "⋊",
          rtri: "▹",
          rtrie: "⊵",
          rtrif: "▸",
          rtriltri: "⧎",
          RuleDelayed: "⧴",
          ruluhar: "⥨",
          rx: "℞",
          sacute: "ś",
          Sacute: "Ś",
          sbquo: "‚",
          sc: "≻",
          Sc: "⪼",
          scap: "⪸",
          scaron: "š",
          Scaron: "Š",
          sccue: "≽",
          sce: "⪰",
          scE: "⪴",
          scedil: "ş",
          Scedil: "Ş",
          scirc: "ŝ",
          Scirc: "Ŝ",
          scnap: "⪺",
          scnE: "⪶",
          scnsim: "⋩",
          scpolint: "⨓",
          scsim: "≿",
          scy: "с",
          Scy: "С",
          sdot: "⋅",
          sdotb: "⊡",
          sdote: "⩦",
          searhk: "⤥",
          searr: "↘",
          seArr: "⇘",
          searrow: "↘",
          sect: "\xa7",
          semi: ";",
          seswar: "⤩",
          setminus: "∖",
          setmn: "∖",
          sext: "✶",
          sfr: "\uD835\uDD30",
          Sfr: "\uD835\uDD16",
          sfrown: "⌢",
          sharp: "♯",
          shchcy: "щ",
          SHCHcy: "Щ",
          shcy: "ш",
          SHcy: "Ш",
          ShortDownArrow: "↓",
          ShortLeftArrow: "←",
          shortmid: "∣",
          shortparallel: "∥",
          ShortRightArrow: "→",
          ShortUpArrow: "↑",
          shy: "\xad",
          sigma: "σ",
          Sigma: "Σ",
          sigmaf: "ς",
          sigmav: "ς",
          sim: "∼",
          simdot: "⩪",
          sime: "≃",
          simeq: "≃",
          simg: "⪞",
          simgE: "⪠",
          siml: "⪝",
          simlE: "⪟",
          simne: "≆",
          simplus: "⨤",
          simrarr: "⥲",
          slarr: "←",
          SmallCircle: "∘",
          smallsetminus: "∖",
          smashp: "⨳",
          smeparsl: "⧤",
          smid: "∣",
          smile: "⌣",
          smt: "⪪",
          smte: "⪬",
          smtes: "⪬︀",
          softcy: "ь",
          SOFTcy: "Ь",
          sol: "/",
          solb: "⧄",
          solbar: "⌿",
          sopf: "\uD835\uDD64",
          Sopf: "\uD835\uDD4A",
          spades: "♠",
          spadesuit: "♠",
          spar: "∥",
          sqcap: "⊓",
          sqcaps: "⊓︀",
          sqcup: "⊔",
          sqcups: "⊔︀",
          Sqrt: "√",
          sqsub: "⊏",
          sqsube: "⊑",
          sqsubset: "⊏",
          sqsubseteq: "⊑",
          sqsup: "⊐",
          sqsupe: "⊒",
          sqsupset: "⊐",
          sqsupseteq: "⊒",
          squ: "□",
          square: "□",
          Square: "□",
          SquareIntersection: "⊓",
          SquareSubset: "⊏",
          SquareSubsetEqual: "⊑",
          SquareSuperset: "⊐",
          SquareSupersetEqual: "⊒",
          SquareUnion: "⊔",
          squarf: "▪",
          squf: "▪",
          srarr: "→",
          sscr: "\uD835\uDCC8",
          Sscr: "\uD835\uDCAE",
          ssetmn: "∖",
          ssmile: "⌣",
          sstarf: "⋆",
          star: "☆",
          Star: "⋆",
          starf: "★",
          straightepsilon: "ϵ",
          straightphi: "ϕ",
          strns: "\xaf",
          sub: "⊂",
          Sub: "⋐",
          subdot: "⪽",
          sube: "⊆",
          subE: "⫅",
          subedot: "⫃",
          submult: "⫁",
          subne: "⊊",
          subnE: "⫋",
          subplus: "⪿",
          subrarr: "⥹",
          subset: "⊂",
          Subset: "⋐",
          subseteq: "⊆",
          subseteqq: "⫅",
          SubsetEqual: "⊆",
          subsetneq: "⊊",
          subsetneqq: "⫋",
          subsim: "⫇",
          subsub: "⫕",
          subsup: "⫓",
          succ: "≻",
          succapprox: "⪸",
          succcurlyeq: "≽",
          Succeeds: "≻",
          SucceedsEqual: "⪰",
          SucceedsSlantEqual: "≽",
          SucceedsTilde: "≿",
          succeq: "⪰",
          succnapprox: "⪺",
          succneqq: "⪶",
          succnsim: "⋩",
          succsim: "≿",
          SuchThat: "∋",
          sum: "∑",
          Sum: "∑",
          sung: "♪",
          sup: "⊃",
          Sup: "⋑",
          sup1: "\xb9",
          sup2: "\xb2",
          sup3: "\xb3",
          supdot: "⪾",
          supdsub: "⫘",
          supe: "⊇",
          supE: "⫆",
          supedot: "⫄",
          Superset: "⊃",
          SupersetEqual: "⊇",
          suphsol: "⟉",
          suphsub: "⫗",
          suplarr: "⥻",
          supmult: "⫂",
          supne: "⊋",
          supnE: "⫌",
          supplus: "⫀",
          supset: "⊃",
          Supset: "⋑",
          supseteq: "⊇",
          supseteqq: "⫆",
          supsetneq: "⊋",
          supsetneqq: "⫌",
          supsim: "⫈",
          supsub: "⫔",
          supsup: "⫖",
          swarhk: "⤦",
          swarr: "↙",
          swArr: "⇙",
          swarrow: "↙",
          swnwar: "⤪",
          szlig: "\xdf",
          Tab: "	",
          target: "⌖",
          tau: "τ",
          Tau: "Τ",
          tbrk: "⎴",
          tcaron: "ť",
          Tcaron: "Ť",
          tcedil: "ţ",
          Tcedil: "Ţ",
          tcy: "т",
          Tcy: "Т",
          tdot: "⃛",
          telrec: "⌕",
          tfr: "\uD835\uDD31",
          Tfr: "\uD835\uDD17",
          there4: "∴",
          therefore: "∴",
          Therefore: "∴",
          theta: "θ",
          Theta: "Θ",
          thetasym: "ϑ",
          thetav: "ϑ",
          thickapprox: "≈",
          thicksim: "∼",
          ThickSpace: "  ",
          thinsp: " ",
          ThinSpace: " ",
          thkap: "≈",
          thksim: "∼",
          thorn: "\xfe",
          THORN: "\xde",
          tilde: "˜",
          Tilde: "∼",
          TildeEqual: "≃",
          TildeFullEqual: "≅",
          TildeTilde: "≈",
          times: "\xd7",
          timesb: "⊠",
          timesbar: "⨱",
          timesd: "⨰",
          tint: "∭",
          toea: "⤨",
          top: "⊤",
          topbot: "⌶",
          topcir: "⫱",
          topf: "\uD835\uDD65",
          Topf: "\uD835\uDD4B",
          topfork: "⫚",
          tosa: "⤩",
          tprime: "‴",
          trade: "™",
          TRADE: "™",
          triangle: "▵",
          triangledown: "▿",
          triangleleft: "◃",
          trianglelefteq: "⊴",
          triangleq: "≜",
          triangleright: "▹",
          trianglerighteq: "⊵",
          tridot: "◬",
          trie: "≜",
          triminus: "⨺",
          TripleDot: "⃛",
          triplus: "⨹",
          trisb: "⧍",
          tritime: "⨻",
          trpezium: "⏢",
          tscr: "\uD835\uDCC9",
          Tscr: "\uD835\uDCAF",
          tscy: "ц",
          TScy: "Ц",
          tshcy: "ћ",
          TSHcy: "Ћ",
          tstrok: "ŧ",
          Tstrok: "Ŧ",
          twixt: "≬",
          twoheadleftarrow: "↞",
          twoheadrightarrow: "↠",
          uacute: "\xfa",
          Uacute: "\xda",
          uarr: "↑",
          uArr: "⇑",
          Uarr: "↟",
          Uarrocir: "⥉",
          ubrcy: "ў",
          Ubrcy: "Ў",
          ubreve: "ŭ",
          Ubreve: "Ŭ",
          ucirc: "\xfb",
          Ucirc: "\xdb",
          ucy: "у",
          Ucy: "У",
          udarr: "⇅",
          udblac: "ű",
          Udblac: "Ű",
          udhar: "⥮",
          ufisht: "⥾",
          ufr: "\uD835\uDD32",
          Ufr: "\uD835\uDD18",
          ugrave: "\xf9",
          Ugrave: "\xd9",
          uHar: "⥣",
          uharl: "↿",
          uharr: "↾",
          uhblk: "▀",
          ulcorn: "⌜",
          ulcorner: "⌜",
          ulcrop: "⌏",
          ultri: "◸",
          umacr: "ū",
          Umacr: "Ū",
          uml: "\xa8",
          UnderBar: "_",
          UnderBrace: "⏟",
          UnderBracket: "⎵",
          UnderParenthesis: "⏝",
          Union: "⋃",
          UnionPlus: "⊎",
          uogon: "ų",
          Uogon: "Ų",
          uopf: "\uD835\uDD66",
          Uopf: "\uD835\uDD4C",
          uparrow: "↑",
          Uparrow: "⇑",
          UpArrow: "↑",
          UpArrowBar: "⤒",
          UpArrowDownArrow: "⇅",
          updownarrow: "↕",
          Updownarrow: "⇕",
          UpDownArrow: "↕",
          UpEquilibrium: "⥮",
          upharpoonleft: "↿",
          upharpoonright: "↾",
          uplus: "⊎",
          UpperLeftArrow: "↖",
          UpperRightArrow: "↗",
          upsi: "υ",
          Upsi: "ϒ",
          upsih: "ϒ",
          upsilon: "υ",
          Upsilon: "Υ",
          UpTee: "⊥",
          UpTeeArrow: "↥",
          upuparrows: "⇈",
          urcorn: "⌝",
          urcorner: "⌝",
          urcrop: "⌎",
          uring: "ů",
          Uring: "Ů",
          urtri: "◹",
          uscr: "\uD835\uDCCA",
          Uscr: "\uD835\uDCB0",
          utdot: "⋰",
          utilde: "ũ",
          Utilde: "Ũ",
          utri: "▵",
          utrif: "▴",
          uuarr: "⇈",
          uuml: "\xfc",
          Uuml: "\xdc",
          uwangle: "⦧",
          vangrt: "⦜",
          varepsilon: "ϵ",
          varkappa: "ϰ",
          varnothing: "∅",
          varphi: "ϕ",
          varpi: "ϖ",
          varpropto: "∝",
          varr: "↕",
          vArr: "⇕",
          varrho: "ϱ",
          varsigma: "ς",
          varsubsetneq: "⊊︀",
          varsubsetneqq: "⫋︀",
          varsupsetneq: "⊋︀",
          varsupsetneqq: "⫌︀",
          vartheta: "ϑ",
          vartriangleleft: "⊲",
          vartriangleright: "⊳",
          vBar: "⫨",
          Vbar: "⫫",
          vBarv: "⫩",
          vcy: "в",
          Vcy: "В",
          vdash: "⊢",
          vDash: "⊨",
          Vdash: "⊩",
          VDash: "⊫",
          Vdashl: "⫦",
          vee: "∨",
          Vee: "⋁",
          veebar: "⊻",
          veeeq: "≚",
          vellip: "⋮",
          verbar: "|",
          Verbar: "‖",
          vert: "|",
          Vert: "‖",
          VerticalBar: "∣",
          VerticalLine: "|",
          VerticalSeparator: "❘",
          VerticalTilde: "≀",
          VeryThinSpace: " ",
          vfr: "\uD835\uDD33",
          Vfr: "\uD835\uDD19",
          vltri: "⊲",
          vnsub: "⊂⃒",
          vnsup: "⊃⃒",
          vopf: "\uD835\uDD67",
          Vopf: "\uD835\uDD4D",
          vprop: "∝",
          vrtri: "⊳",
          vscr: "\uD835\uDCCB",
          Vscr: "\uD835\uDCB1",
          vsubne: "⊊︀",
          vsubnE: "⫋︀",
          vsupne: "⊋︀",
          vsupnE: "⫌︀",
          Vvdash: "⊪",
          vzigzag: "⦚",
          wcirc: "ŵ",
          Wcirc: "Ŵ",
          wedbar: "⩟",
          wedge: "∧",
          Wedge: "⋀",
          wedgeq: "≙",
          weierp: "℘",
          wfr: "\uD835\uDD34",
          Wfr: "\uD835\uDD1A",
          wopf: "\uD835\uDD68",
          Wopf: "\uD835\uDD4E",
          wp: "℘",
          wr: "≀",
          wreath: "≀",
          wscr: "\uD835\uDCCC",
          Wscr: "\uD835\uDCB2",
          xcap: "⋂",
          xcirc: "◯",
          xcup: "⋃",
          xdtri: "▽",
          xfr: "\uD835\uDD35",
          Xfr: "\uD835\uDD1B",
          xharr: "⟷",
          xhArr: "⟺",
          xi: "ξ",
          Xi: "Ξ",
          xlarr: "⟵",
          xlArr: "⟸",
          xmap: "⟼",
          xnis: "⋻",
          xodot: "⨀",
          xopf: "\uD835\uDD69",
          Xopf: "\uD835\uDD4F",
          xoplus: "⨁",
          xotime: "⨂",
          xrarr: "⟶",
          xrArr: "⟹",
          xscr: "\uD835\uDCCD",
          Xscr: "\uD835\uDCB3",
          xsqcup: "⨆",
          xuplus: "⨄",
          xutri: "△",
          xvee: "⋁",
          xwedge: "⋀",
          yacute: "\xfd",
          Yacute: "\xdd",
          yacy: "я",
          YAcy: "Я",
          ycirc: "ŷ",
          Ycirc: "Ŷ",
          ycy: "ы",
          Ycy: "Ы",
          yen: "\xa5",
          yfr: "\uD835\uDD36",
          Yfr: "\uD835\uDD1C",
          yicy: "ї",
          YIcy: "Ї",
          yopf: "\uD835\uDD6A",
          Yopf: "\uD835\uDD50",
          yscr: "\uD835\uDCCE",
          Yscr: "\uD835\uDCB4",
          yucy: "ю",
          YUcy: "Ю",
          yuml: "\xff",
          Yuml: "Ÿ",
          zacute: "ź",
          Zacute: "Ź",
          zcaron: "ž",
          Zcaron: "Ž",
          zcy: "з",
          Zcy: "З",
          zdot: "ż",
          Zdot: "Ż",
          zeetrf: "ℨ",
          ZeroWidthSpace: "​",
          zeta: "ζ",
          Zeta: "Ζ",
          zfr: "\uD835\uDD37",
          Zfr: "ℨ",
          zhcy: "ж",
          ZHcy: "Ж",
          zigrarr: "⇝",
          zopf: "\uD835\uDD6B",
          Zopf: "ℤ",
          zscr: "\uD835\uDCCF",
          Zscr: "\uD835\uDCB5",
          zwj: "‍",
          zwnj: "‌",
        }),
        (g = {
          aacute: "\xe1",
          Aacute: "\xc1",
          acirc: "\xe2",
          Acirc: "\xc2",
          acute: "\xb4",
          aelig: "\xe6",
          AElig: "\xc6",
          agrave: "\xe0",
          Agrave: "\xc0",
          amp: "&",
          AMP: "&",
          aring: "\xe5",
          Aring: "\xc5",
          atilde: "\xe3",
          Atilde: "\xc3",
          auml: "\xe4",
          Auml: "\xc4",
          brvbar: "\xa6",
          ccedil: "\xe7",
          Ccedil: "\xc7",
          cedil: "\xb8",
          cent: "\xa2",
          copy: "\xa9",
          COPY: "\xa9",
          curren: "\xa4",
          deg: "\xb0",
          divide: "\xf7",
          eacute: "\xe9",
          Eacute: "\xc9",
          ecirc: "\xea",
          Ecirc: "\xca",
          egrave: "\xe8",
          Egrave: "\xc8",
          eth: "\xf0",
          ETH: "\xd0",
          euml: "\xeb",
          Euml: "\xcb",
          frac12: "\xbd",
          frac14: "\xbc",
          frac34: "\xbe",
          gt: ">",
          GT: ">",
          iacute: "\xed",
          Iacute: "\xcd",
          icirc: "\xee",
          Icirc: "\xce",
          iexcl: "\xa1",
          igrave: "\xec",
          Igrave: "\xcc",
          iquest: "\xbf",
          iuml: "\xef",
          Iuml: "\xcf",
          laquo: "\xab",
          lt: "<",
          LT: "<",
          macr: "\xaf",
          micro: "\xb5",
          middot: "\xb7",
          nbsp: "\xa0",
          not: "\xac",
          ntilde: "\xf1",
          Ntilde: "\xd1",
          oacute: "\xf3",
          Oacute: "\xd3",
          ocirc: "\xf4",
          Ocirc: "\xd4",
          ograve: "\xf2",
          Ograve: "\xd2",
          ordf: "\xaa",
          ordm: "\xba",
          oslash: "\xf8",
          Oslash: "\xd8",
          otilde: "\xf5",
          Otilde: "\xd5",
          ouml: "\xf6",
          Ouml: "\xd6",
          para: "\xb6",
          plusmn: "\xb1",
          pound: "\xa3",
          quot: '"',
          QUOT: '"',
          raquo: "\xbb",
          reg: "\xae",
          REG: "\xae",
          sect: "\xa7",
          shy: "\xad",
          sup1: "\xb9",
          sup2: "\xb2",
          sup3: "\xb3",
          szlig: "\xdf",
          thorn: "\xfe",
          THORN: "\xde",
          times: "\xd7",
          uacute: "\xfa",
          Uacute: "\xda",
          ucirc: "\xfb",
          Ucirc: "\xdb",
          ugrave: "\xf9",
          Ugrave: "\xd9",
          uml: "\xa8",
          uuml: "\xfc",
          Uuml: "\xdc",
          yacute: "\xfd",
          Yacute: "\xdd",
          yen: "\xa5",
          yuml: "\xff",
        }),
        (E = {
          0: "�",
          128: "€",
          130: "‚",
          131: "ƒ",
          132: "„",
          133: "…",
          134: "†",
          135: "‡",
          136: "ˆ",
          137: "‰",
          138: "Š",
          139: "‹",
          140: "Œ",
          142: "Ž",
          145: "‘",
          146: "’",
          147: "“",
          148: "”",
          149: "•",
          150: "–",
          151: "—",
          152: "˜",
          153: "™",
          154: "š",
          155: "›",
          156: "œ",
          158: "ž",
          159: "Ÿ",
        }),
        (T = [
          1, 2, 3, 4, 5, 6, 7, 8, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
          23, 24, 25, 26, 27, 28, 29, 30, 31, 127, 128, 129, 130, 131, 132, 133,
          134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147,
          148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 64976,
          64977, 64978, 64979, 64980, 64981, 64982, 64983, 64984, 64985, 64986,
          64987, 64988, 64989, 64990, 64991, 64992, 64993, 64994, 64995, 64996,
          64997, 64998, 64999, 65e3, 65001, 65002, 65003, 65004, 65005, 65006,
          65007, 65534, 65535, 131070, 131071, 196606, 196607, 262142, 262143,
          327678, 327679, 393214, 393215, 458750, 458751, 524286, 524287,
          589822, 589823, 655358, 655359, 720894, 720895, 786430, 786431,
          851966, 851967, 917502, 917503, 983038, 983039, 1048574, 1048575,
          1114110, 1114111,
        ]),
        (A = String.fromCharCode),
        (b = {}.hasOwnProperty),
        (D = function (e, t) {
          return b.call(e, t);
        }),
        (y = function (e, t) {
          for (var r = -1, n = e.length; ++r < n; ) if (e[r] == t) return !0;
          return !1;
        }),
        (_ = function (e, t) {
          if (!e) return t;
          var r,
            n = {};
          for (r in t) n[r] = D(e, r) ? e[r] : t[r];
          return n;
        }),
        (S = function (e, t) {
          var r = "";
          return (e >= 55296 && e <= 57343) || e > 1114111
            ? (t &&
                N("character reference outside the permissible Unicode range"),
              "�")
            : D(E, e)
            ? (t && N("disallowed character reference"), E[e])
            : (t && y(T, e) && N("disallowed character reference"),
              e > 65535 &&
                ((e -= 65536),
                (r += A(((e >>> 10) & 1023) | 55296)),
                (e = 56320 | (1023 & e))),
              (r += A(e)));
        }),
        (C = function (e) {
          return "&#x" + e.toString(16).toUpperCase() + ";";
        }),
        (k = function (e) {
          return "&#" + e + ";";
        }),
        (N = function (e) {
          throw Error("Parse error: " + e);
        }),
        ((I = function (e, t) {
          (t = _(t, I.options)).strict &&
            h.test(e) &&
            N("forbidden code point");
          var r = t.encodeEverything,
            n = t.useNamedReferences,
            a = t.allowUnsafeSymbols,
            p = t.decimal ? k : C,
            d = function (e) {
              return p(e.charCodeAt(0));
            };
          return (
            r
              ? ((e = e.replace(o, function (e) {
                  return n && D(c, e) ? "&" + c[e] + ";" : d(e);
                })),
                n &&
                  (e = e
                    .replace(/&gt;\u20D2/g, "&nvgt;")
                    .replace(/&lt;\u20D2/g, "&nvlt;")
                    .replace(/&#x66;&#x6A;/g, "&fjlig;")),
                n &&
                  (e = e.replace(l, function (e) {
                    return "&" + c[e] + ";";
                  })))
              : n
              ? (a ||
                  (e = e.replace(u, function (e) {
                    return "&" + c[e] + ";";
                  })),
                (e = (e = e
                  .replace(/&gt;\u20D2/g, "&nvgt;")
                  .replace(/&lt;\u20D2/g, "&nvlt;")).replace(l, function (e) {
                  return "&" + c[e] + ";";
                })))
              : a || (e = e.replace(u, d)),
            e
              .replace(i, function (e) {
                return p(
                  (e.charCodeAt(0) - 55296) * 1024 +
                    e.charCodeAt(1) -
                    56320 +
                    65536
                );
              })
              .replace(s, d)
          );
        }).options = {
          allowUnsafeSymbols: !1,
          encodeEverything: !1,
          strict: !1,
          useNamedReferences: !1,
          decimal: !1,
        }),
        ((v = function (e, t) {
          var r = (t = _(t, v.options)).strict;
          return (
            r && d.test(e) && N("malformed character reference"),
            e.replace(f, function (e, n, a, i, o, s, l, c, u) {
              var p, d;
              return n
                ? m[(d = n)]
                : a
                ? ((d = a), i && t.isAttributeValue)
                  ? (r &&
                      "=" == i &&
                      N("`&` did not start a character reference"),
                    e)
                  : (r &&
                      N(
                        "named character reference was not terminated by a semicolon"
                      ),
                    g[d] + (i || ""))
                : o
                ? ((p = s),
                  r &&
                    !p &&
                    N("character reference was not terminated by a semicolon"),
                  S(parseInt(o, 10), r))
                : l
                ? ((p = c),
                  r &&
                    !p &&
                    N("character reference was not terminated by a semicolon"),
                  S(parseInt(l, 16), r))
                : (r &&
                    N(
                      "named character reference was not terminated by a semicolon"
                    ),
                  e);
            })
          );
        }).options = { isAttributeValue: !1, strict: !1 }),
        (O = {
          version: "1.2.0",
          encode: I,
          decode: v,
          escape: function (e) {
            return e.replace(u, function (e) {
              return p[e];
            });
          },
          unescape: v,
        }),
        void 0 !==
          (n = function () {
            return O;
          }.call(t, r, t, e)) && (e.exports = n);
    },
    8139: function (e) {
      var t = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,
        r = /\n/g,
        n = /^\s*/,
        a = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
        i = /^:\s*/,
        o = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,
        s = /^[;\s]*/,
        l = /^\s+|\s+$/g;
      function c(e) {
        return e ? e.replace(l, "") : "";
      }
      e.exports = function (e, l) {
        if ("string" != typeof e)
          throw TypeError("First argument must be a string");
        if (!e) return [];
        l = l || {};
        var u = 1,
          p = 1;
        function d(e) {
          var t = e.match(r);
          t && (u += t.length);
          var n = e.lastIndexOf("\n");
          p = ~n ? e.length - n : p + e.length;
        }
        function h() {
          var e = { line: u, column: p };
          return function (t) {
            return (t.position = new f(e)), E(n), t;
          };
        }
        function f(e) {
          (this.start = e),
            (this.end = { line: u, column: p }),
            (this.source = l.source);
        }
        f.prototype.content = e;
        var m = [];
        function g(t) {
          var r = Error(l.source + ":" + u + ":" + p + ": " + t);
          if (
            ((r.reason = t),
            (r.filename = l.source),
            (r.line = u),
            (r.column = p),
            (r.source = e),
            l.silent)
          )
            m.push(r);
          else throw r;
        }
        function E(t) {
          var r = t.exec(e);
          if (r) {
            var n = r[0];
            return d(n), (e = e.slice(n.length)), r;
          }
        }
        function T(e) {
          var t;
          for (e = e || []; (t = A()); ) !1 !== t && e.push(t);
          return e;
        }
        function A() {
          var t = h();
          if ("/" == e.charAt(0) && "*" == e.charAt(1)) {
            for (
              var r = 2;
              "" != e.charAt(r) &&
              ("*" != e.charAt(r) || "/" != e.charAt(r + 1));

            )
              ++r;
            if (((r += 2), "" === e.charAt(r - 1)))
              return g("End of comment missing");
            var n = e.slice(2, r - 2);
            return (
              (p += 2),
              d(n),
              (e = e.slice(r)),
              (p += 2),
              t({ type: "comment", comment: n })
            );
          }
        }
        return (
          E(n),
          (function () {
            var e,
              r = [];
            for (
              T(r);
              (e = (function () {
                var e = h(),
                  r = E(a);
                if (r) {
                  if ((A(), !E(i))) return g("property missing ':'");
                  var n = E(o),
                    l = e({
                      type: "declaration",
                      property: c(r[0].replace(t, "")),
                      value: n ? c(n[0].replace(t, "")) : "",
                    });
                  return E(s), l;
                }
              })());

            )
              !1 !== e && (r.push(e), T(r));
            return r;
          })()
        );
      };
    },
    978: function (e, t, r) {
      "use strict";
      let n, a, i;
      r.d(t, {
        Z: function () {
          return nS;
        },
      });
      var o,
        s,
        l = r(7294),
        c = r.t(l, 2),
        u = r(512);
      function p(e, t, r) {
        let n = {};
        for (let a in e) {
          let i = e[a],
            o = "",
            s = !0;
          for (let e = 0; e < i.length; e += 1) {
            let n = i[e];
            n &&
              ((o += (!0 === s ? "" : " ") + t(n)),
              (s = !1),
              r && r[n] && (o += " " + r[n]));
          }
          n[a] = o;
        }
        return n;
      }
      function d(e, t) {
        "function" == typeof e ? e(t) : e && (e.current = t);
      }
      function h(...e) {
        return l.useMemo(
          () =>
            e.every((e) => null == e)
              ? null
              : (t) => {
                  e.forEach((e) => {
                    d(e, t);
                  });
                },
          e
        );
      }
      function f(e) {
        return parseInt(l.version, 10) >= 19
          ? e?.props?.ref || null
          : e?.ref || null;
      }
      function m(e) {
        return (e && e.ownerDocument) || document;
      }
      var g = r(5893);
      function E(e) {
        let t = [],
          r = [];
        return (
          Array.from(
            e.querySelectorAll(
              'input,select,textarea,a[href],button,[tabindex],audio[controls],video[controls],[contenteditable]:not([contenteditable="false"])'
            )
          ).forEach((e, n) => {
            let a = (function (e) {
              let t = parseInt(e.getAttribute("tabindex") || "", 10);
              return Number.isNaN(t)
                ? "true" === e.contentEditable ||
                  (("AUDIO" === e.nodeName ||
                    "VIDEO" === e.nodeName ||
                    "DETAILS" === e.nodeName) &&
                    null === e.getAttribute("tabindex"))
                  ? 0
                  : e.tabIndex
                : t;
            })(e);
            -1 === a ||
              e.disabled ||
              ("INPUT" === e.tagName && "hidden" === e.type) ||
              (function (e) {
                if ("INPUT" !== e.tagName || "radio" !== e.type || !e.name)
                  return !1;
                let t = (t) =>
                    e.ownerDocument.querySelector(
                      'input[type="radio"]'.concat(t)
                    ),
                  r = t('[name="'.concat(e.name, '"]:checked'));
                return r || (r = t('[name="'.concat(e.name, '"]'))), r !== e;
              })(e) ||
              (0 === a
                ? t.push(e)
                : r.push({ documentOrder: n, tabIndex: a, node: e }));
          }),
          r
            .sort((e, t) =>
              e.tabIndex === t.tabIndex
                ? e.documentOrder - t.documentOrder
                : e.tabIndex - t.tabIndex
            )
            .map((e) => e.node)
            .concat(t)
        );
      }
      function T() {
        return !0;
      }
      var A = function (e) {
          let {
              children: t,
              disableAutoFocus: r = !1,
              disableEnforceFocus: n = !1,
              disableRestoreFocus: a = !1,
              getTabbable: i = E,
              isEnabled: o = T,
              open: s,
            } = e,
            c = l.useRef(!1),
            u = l.useRef(null),
            p = l.useRef(null),
            d = l.useRef(null),
            A = l.useRef(null),
            b = l.useRef(!1),
            D = l.useRef(null),
            y = h(f(t), D),
            _ = l.useRef(null);
          l.useEffect(() => {
            s && D.current && (b.current = !r);
          }, [r, s]),
            l.useEffect(() => {
              if (!s || !D.current) return;
              let e = m(D.current);
              return (
                !D.current.contains(e.activeElement) &&
                  (D.current.hasAttribute("tabIndex") ||
                    D.current.setAttribute("tabIndex", "-1"),
                  b.current && D.current.focus()),
                () => {
                  a ||
                    (d.current &&
                      d.current.focus &&
                      ((c.current = !0), d.current.focus()),
                    (d.current = null));
                }
              );
            }, [s]),
            l.useEffect(() => {
              if (!s || !D.current) return;
              let e = m(D.current),
                t = (t) => {
                  (_.current = t),
                    !n &&
                      o() &&
                      "Tab" === t.key &&
                      e.activeElement === D.current &&
                      t.shiftKey &&
                      ((c.current = !0), p.current && p.current.focus());
                },
                r = () => {
                  let t = D.current;
                  if (null === t) return;
                  if (!e.hasFocus() || !o() || c.current) {
                    c.current = !1;
                    return;
                  }
                  if (
                    t.contains(e.activeElement) ||
                    (n &&
                      e.activeElement !== u.current &&
                      e.activeElement !== p.current)
                  )
                    return;
                  if (e.activeElement !== A.current) A.current = null;
                  else if (null !== A.current) return;
                  if (!b.current) return;
                  let r = [];
                  if (
                    ((e.activeElement === u.current ||
                      e.activeElement === p.current) &&
                      (r = i(D.current)),
                    r.length > 0)
                  ) {
                    var a, s;
                    let e = !!(
                        (null === (a = _.current) || void 0 === a
                          ? void 0
                          : a.shiftKey) &&
                        (null === (s = _.current) || void 0 === s
                          ? void 0
                          : s.key) === "Tab"
                      ),
                      t = r[0],
                      n = r[r.length - 1];
                    "string" != typeof t &&
                      "string" != typeof n &&
                      (e ? n.focus() : t.focus());
                  } else t.focus();
                };
              e.addEventListener("focusin", r),
                e.addEventListener("keydown", t, !0);
              let a = setInterval(() => {
                e.activeElement && "BODY" === e.activeElement.tagName && r();
              }, 50);
              return () => {
                clearInterval(a),
                  e.removeEventListener("focusin", r),
                  e.removeEventListener("keydown", t, !0);
              };
            }, [r, n, a, o, s, i]);
          let S = (e) => {
            null === d.current && (d.current = e.relatedTarget),
              (b.current = !0);
          };
          return (0, g.jsxs)(l.Fragment, {
            children: [
              (0, g.jsx)("div", {
                tabIndex: s ? 0 : -1,
                onFocus: S,
                ref: u,
                "data-testid": "sentinelStart",
              }),
              l.cloneElement(t, {
                ref: y,
                onFocus: (e) => {
                  null === d.current && (d.current = e.relatedTarget),
                    (b.current = !0),
                    (A.current = e.target);
                  let r = t.props.onFocus;
                  r && r(e);
                },
              }),
              (0, g.jsx)("div", {
                tabIndex: s ? 0 : -1,
                onFocus: S,
                ref: p,
                "data-testid": "sentinelEnd",
              }),
            ],
          });
        },
        b = r(3935);
      let D = "undefined" != typeof window ? l.useLayoutEffect : l.useEffect,
        y = l.forwardRef(function (e, t) {
          let { children: r, container: n, disablePortal: a = !1 } = e,
            [i, o] = l.useState(null),
            s = h(l.isValidElement(r) ? f(r) : null, t);
          return (D(() => {
            !a && o(("function" == typeof n ? n() : n) || document.body);
          }, [n, a]),
          D(() => {
            if (i && !a)
              return (
                d(t, i),
                () => {
                  d(t, null);
                }
              );
          }, [t, i, a]),
          a)
            ? l.isValidElement(r)
              ? l.cloneElement(r, { ref: s })
              : r
            : i
            ? b.createPortal(r, i)
            : i;
        });
      var _ = r(7462),
        S = (function () {
          function e(e) {
            var t = this;
            (this._insertTag = function (e) {
              var r;
              (r =
                0 === t.tags.length
                  ? t.insertionPoint
                    ? t.insertionPoint.nextSibling
                    : t.prepend
                    ? t.container.firstChild
                    : t.before
                  : t.tags[t.tags.length - 1].nextSibling),
                t.container.insertBefore(e, r),
                t.tags.push(e);
            }),
              (this.isSpeedy = void 0 === e.speedy || e.speedy),
              (this.tags = []),
              (this.ctr = 0),
              (this.nonce = e.nonce),
              (this.key = e.key),
              (this.container = e.container),
              (this.prepend = e.prepend),
              (this.insertionPoint = e.insertionPoint),
              (this.before = null);
          }
          var t = e.prototype;
          return (
            (t.hydrate = function (e) {
              e.forEach(this._insertTag);
            }),
            (t.insert = function (e) {
              if (this.ctr % (this.isSpeedy ? 65e3 : 1) == 0) {
                var t;
                this._insertTag(
                  ((t = document.createElement("style")).setAttribute(
                    "data-emotion",
                    this.key
                  ),
                  void 0 !== this.nonce && t.setAttribute("nonce", this.nonce),
                  t.appendChild(document.createTextNode("")),
                  t.setAttribute("data-s", ""),
                  t)
                );
              }
              var r = this.tags[this.tags.length - 1];
              if (this.isSpeedy) {
                var n = (function (e) {
                  if (e.sheet) return e.sheet;
                  for (var t = 0; t < document.styleSheets.length; t++)
                    if (document.styleSheets[t].ownerNode === e)
                      return document.styleSheets[t];
                })(r);
                try {
                  n.insertRule(e, n.cssRules.length);
                } catch (e) {}
              } else r.appendChild(document.createTextNode(e));
              this.ctr++;
            }),
            (t.flush = function () {
              this.tags.forEach(function (e) {
                var t;
                return null == (t = e.parentNode) ? void 0 : t.removeChild(e);
              }),
                (this.tags = []),
                (this.ctr = 0);
            }),
            e
          );
        })(),
        C = Math.abs,
        k = String.fromCharCode,
        N = Object.assign;
      function I(e, t, r) {
        return e.replace(t, r);
      }
      function v(e, t) {
        return e.indexOf(t);
      }
      function O(e, t) {
        return 0 | e.charCodeAt(t);
      }
      function R(e, t, r) {
        return e.slice(t, r);
      }
      function L(e) {
        return e.length;
      }
      function x(e, t) {
        return t.push(e), e;
      }
      var w = 1,
        P = 1,
        M = 0,
        B = 0,
        F = 0,
        U = "";
      function H(e, t, r, n, a, i, o) {
        return {
          value: e,
          root: t,
          parent: r,
          type: n,
          props: a,
          children: i,
          line: w,
          column: P,
          length: o,
          return: "",
        };
      }
      function q(e, t) {
        return N(
          H("", null, null, "", null, null, 0),
          e,
          { length: -e.length },
          t
        );
      }
      function G() {
        return (F = B < M ? O(U, B++) : 0), P++, 10 === F && ((P = 1), w++), F;
      }
      function Y() {
        return O(U, B);
      }
      function V(e) {
        switch (e) {
          case 0:
          case 9:
          case 10:
          case 13:
          case 32:
            return 5;
          case 33:
          case 43:
          case 44:
          case 47:
          case 62:
          case 64:
          case 126:
          case 59:
          case 123:
          case 125:
            return 4;
          case 58:
            return 3;
          case 34:
          case 39:
          case 40:
          case 91:
            return 2;
          case 41:
          case 93:
            return 1;
        }
        return 0;
      }
      function z(e) {
        return (w = P = 1), (M = L((U = e))), (B = 0), [];
      }
      function j(e) {
        var t, r;
        return ((t = B - 1),
        (r = (function e(t) {
          for (; G(); )
            switch (F) {
              case t:
                return B;
              case 34:
              case 39:
                34 !== t && 39 !== t && e(F);
                break;
              case 40:
                41 === t && e(t);
                break;
              case 92:
                G();
            }
          return B;
        })(91 === e ? e + 2 : 40 === e ? e + 1 : e)),
        R(U, t, r)).trim();
      }
      var W = "-ms-",
        Q = "-moz-",
        K = "-webkit-",
        X = "comm",
        $ = "rule",
        Z = "decl",
        J = "@keyframes";
      function ee(e, t) {
        for (var r = "", n = e.length, a = 0; a < n; a++)
          r += t(e[a], a, e, t) || "";
        return r;
      }
      function et(e, t, r, n) {
        switch (e.type) {
          case "@layer":
            if (e.children.length) break;
          case "@import":
          case Z:
            return (e.return = e.return || e.value);
          case X:
            return "";
          case J:
            return (e.return = e.value + "{" + ee(e.children, n) + "}");
          case $:
            e.value = e.props.join(",");
        }
        return L((r = ee(e.children, n)))
          ? (e.return = e.value + "{" + r + "}")
          : "";
      }
      function er(e, t, r, n, a, i, o, s, l, c, u) {
        for (
          var p = a - 1,
            d = 0 === a ? i : [""],
            h = d.length,
            f = 0,
            m = 0,
            g = 0;
          f < n;
          ++f
        )
          for (
            var E = 0, T = R(e, p + 1, (p = C((m = o[f])))), A = e;
            E < h;
            ++E
          )
            (A = (m > 0 ? d[E] + " " + T : I(T, /&\f/g, d[E])).trim()) &&
              (l[g++] = A);
        return H(e, t, r, 0 === a ? $ : s, l, c, u);
      }
      function en(e, t, r, n) {
        return H(e, t, r, Z, R(e, 0, n), R(e, n + 1, -1), n);
      }
      var ea = function (e, t, r) {
          for (
            var n = 0, a = 0;
            (n = a), (a = Y()), 38 === n && 12 === a && (t[r] = 1), !V(a);

          )
            G();
          return R(U, e, B);
        },
        ei = function (e, t) {
          var r = -1,
            n = 44;
          do
            switch (V(n)) {
              case 0:
                38 === n && 12 === Y() && (t[r] = 1), (e[r] += ea(B - 1, t, r));
                break;
              case 2:
                e[r] += j(n);
                break;
              case 4:
                if (44 === n) {
                  (e[++r] = 58 === Y() ? "&\f" : ""), (t[r] = e[r].length);
                  break;
                }
              default:
                e[r] += k(n);
            }
          while ((n = G()));
          return e;
        },
        eo = function (e, t) {
          var r;
          return (r = ei(z(e), t)), (U = ""), r;
        },
        es = new WeakMap(),
        el = function (e) {
          if ("rule" === e.type && e.parent && !(e.length < 1)) {
            for (
              var t = e.value,
                r = e.parent,
                n = e.column === r.column && e.line === r.line;
              "rule" !== r.type;

            )
              if (!(r = r.parent)) return;
            if (
              (1 !== e.props.length || 58 === t.charCodeAt(0) || es.get(r)) &&
              !n
            ) {
              es.set(e, !0);
              for (
                var a = [], i = eo(t, a), o = r.props, s = 0, l = 0;
                s < i.length;
                s++
              )
                for (var c = 0; c < o.length; c++, l++)
                  e.props[l] = a[s]
                    ? i[s].replace(/&\f/g, o[c])
                    : o[c] + " " + i[s];
            }
          }
        },
        ec = function (e) {
          if ("decl" === e.type) {
            var t = e.value;
            108 === t.charCodeAt(0) &&
              98 === t.charCodeAt(2) &&
              ((e.return = ""), (e.value = ""));
          }
        },
        eu = [
          function (e, t, r, n) {
            if (e.length > -1 && !e.return)
              switch (e.type) {
                case Z:
                  e.return = (function e(t, r) {
                    switch (
                      45 ^ O(t, 0)
                        ? (((((((r << 2) ^ O(t, 0)) << 2) ^ O(t, 1)) << 2) ^
                            O(t, 2)) <<
                            2) ^
                          O(t, 3)
                        : 0
                    ) {
                      case 5103:
                        return K + "print-" + t + t;
                      case 5737:
                      case 4201:
                      case 3177:
                      case 3433:
                      case 1641:
                      case 4457:
                      case 2921:
                      case 5572:
                      case 6356:
                      case 5844:
                      case 3191:
                      case 6645:
                      case 3005:
                      case 6391:
                      case 5879:
                      case 5623:
                      case 6135:
                      case 4599:
                      case 4855:
                      case 4215:
                      case 6389:
                      case 5109:
                      case 5365:
                      case 5621:
                      case 3829:
                        return K + t + t;
                      case 5349:
                      case 4246:
                      case 4810:
                      case 6968:
                      case 2756:
                        return K + t + Q + t + W + t + t;
                      case 6828:
                      case 4268:
                        return K + t + W + t + t;
                      case 6165:
                        return K + t + W + "flex-" + t + t;
                      case 5187:
                        return (
                          K +
                          t +
                          I(
                            t,
                            /(\w+).+(:[^]+)/,
                            K + "box-$1$2" + W + "flex-$1$2"
                          ) +
                          t
                        );
                      case 5443:
                        return (
                          K + t + W + "flex-item-" + I(t, /flex-|-self/, "") + t
                        );
                      case 4675:
                        return (
                          K +
                          t +
                          W +
                          "flex-line-pack" +
                          I(t, /align-content|flex-|-self/, "") +
                          t
                        );
                      case 5548:
                        return K + t + W + I(t, "shrink", "negative") + t;
                      case 5292:
                        return K + t + W + I(t, "basis", "preferred-size") + t;
                      case 6060:
                        return (
                          K +
                          "box-" +
                          I(t, "-grow", "") +
                          K +
                          t +
                          W +
                          I(t, "grow", "positive") +
                          t
                        );
                      case 4554:
                        return (
                          K + I(t, /([^-])(transform)/g, "$1" + K + "$2") + t
                        );
                      case 6187:
                        return (
                          I(
                            I(
                              I(t, /(zoom-|grab)/, K + "$1"),
                              /(image-set)/,
                              K + "$1"
                            ),
                            t,
                            ""
                          ) + t
                        );
                      case 5495:
                      case 3959:
                        return I(t, /(image-set\([^]*)/, K + "$1$`$1");
                      case 4968:
                        return (
                          I(
                            I(
                              t,
                              /(.+:)(flex-)?(.*)/,
                              K + "box-pack:$3" + W + "flex-pack:$3"
                            ),
                            /s.+-b[^;]+/,
                            "justify"
                          ) +
                          K +
                          t +
                          t
                        );
                      case 4095:
                      case 3583:
                      case 4068:
                      case 2532:
                        return I(t, /(.+)-inline(.+)/, K + "$1$2") + t;
                      case 8116:
                      case 7059:
                      case 5753:
                      case 5535:
                      case 5445:
                      case 5701:
                      case 4933:
                      case 4677:
                      case 5533:
                      case 5789:
                      case 5021:
                      case 4765:
                        if (L(t) - 1 - r > 6)
                          switch (O(t, r + 1)) {
                            case 109:
                              if (45 !== O(t, r + 4)) break;
                            case 102:
                              return (
                                I(
                                  t,
                                  /(.+:)(.+)-([^]+)/,
                                  "$1" +
                                    K +
                                    "$2-$3$1" +
                                    Q +
                                    (108 == O(t, r + 3) ? "$3" : "$2-$3")
                                ) + t
                              );
                            case 115:
                              return ~v(t, "stretch")
                                ? e(I(t, "stretch", "fill-available"), r) + t
                                : t;
                          }
                        break;
                      case 4949:
                        if (115 !== O(t, r + 1)) break;
                      case 6444:
                        switch (O(t, L(t) - 3 - (~v(t, "!important") && 10))) {
                          case 107:
                            return I(t, ":", ":" + K) + t;
                          case 101:
                            return (
                              I(
                                t,
                                /(.+:)([^;!]+)(;|!.+)?/,
                                "$1" +
                                  K +
                                  (45 === O(t, 14) ? "inline-" : "") +
                                  "box$3$1" +
                                  K +
                                  "$2$3$1" +
                                  W +
                                  "$2box$3"
                              ) + t
                            );
                        }
                        break;
                      case 5936:
                        switch (O(t, r + 11)) {
                          case 114:
                            return (
                              K + t + W + I(t, /[svh]\w+-[tblr]{2}/, "tb") + t
                            );
                          case 108:
                            return (
                              K +
                              t +
                              W +
                              I(t, /[svh]\w+-[tblr]{2}/, "tb-rl") +
                              t
                            );
                          case 45:
                            return (
                              K + t + W + I(t, /[svh]\w+-[tblr]{2}/, "lr") + t
                            );
                        }
                        return K + t + W + t + t;
                    }
                    return t;
                  })(e.value, e.length);
                  break;
                case J:
                  return ee([q(e, { value: I(e.value, "@", "@" + K) })], n);
                case $:
                  if (e.length) {
                    var a, i;
                    return (
                      (a = e.props),
                      (i = function (t) {
                        var r;
                        switch (
                          ((r = t),
                          (r = /(::plac\w+|:read-\w+)/.exec(r)) ? r[0] : r)
                        ) {
                          case ":read-only":
                          case ":read-write":
                            return ee(
                              [
                                q(e, {
                                  props: [I(t, /:(read-\w+)/, ":" + Q + "$1")],
                                }),
                              ],
                              n
                            );
                          case "::placeholder":
                            return ee(
                              [
                                q(e, {
                                  props: [
                                    I(t, /:(plac\w+)/, ":" + K + "input-$1"),
                                  ],
                                }),
                                q(e, {
                                  props: [I(t, /:(plac\w+)/, ":" + Q + "$1")],
                                }),
                                q(e, {
                                  props: [I(t, /:(plac\w+)/, W + "input-$1")],
                                }),
                              ],
                              n
                            );
                        }
                        return "";
                      }),
                      a.map(i).join("")
                    );
                  }
              }
          },
        ],
        ep = {
          animationIterationCount: 1,
          aspectRatio: 1,
          borderImageOutset: 1,
          borderImageSlice: 1,
          borderImageWidth: 1,
          boxFlex: 1,
          boxFlexGroup: 1,
          boxOrdinalGroup: 1,
          columnCount: 1,
          columns: 1,
          flex: 1,
          flexGrow: 1,
          flexPositive: 1,
          flexShrink: 1,
          flexNegative: 1,
          flexOrder: 1,
          gridRow: 1,
          gridRowEnd: 1,
          gridRowSpan: 1,
          gridRowStart: 1,
          gridColumn: 1,
          gridColumnEnd: 1,
          gridColumnSpan: 1,
          gridColumnStart: 1,
          msGridRow: 1,
          msGridRowSpan: 1,
          msGridColumn: 1,
          msGridColumnSpan: 1,
          fontWeight: 1,
          lineHeight: 1,
          opacity: 1,
          order: 1,
          orphans: 1,
          scale: 1,
          tabSize: 1,
          widows: 1,
          zIndex: 1,
          zoom: 1,
          WebkitLineClamp: 1,
          fillOpacity: 1,
          floodOpacity: 1,
          stopOpacity: 1,
          strokeDasharray: 1,
          strokeDashoffset: 1,
          strokeMiterlimit: 1,
          strokeOpacity: 1,
          strokeWidth: 1,
        };
      function ed(e) {
        var t = Object.create(null);
        return function (r) {
          return void 0 === t[r] && (t[r] = e(r)), t[r];
        };
      }
      var eh = /[A-Z]|^ms/g,
        ef = /_EMO_([^_]+?)_([^]*?)_EMO_/g,
        em = function (e) {
          return 45 === e.charCodeAt(1);
        },
        eg = function (e) {
          return null != e && "boolean" != typeof e;
        },
        eE = ed(function (e) {
          return em(e) ? e : e.replace(eh, "-$&").toLowerCase();
        }),
        eT = function (e, t) {
          switch (e) {
            case "animation":
            case "animationName":
              if ("string" == typeof t)
                return t.replace(ef, function (e, t, r) {
                  return (s = { name: t, styles: r, next: s }), t;
                });
          }
          return 1 === ep[e] || em(e) || "number" != typeof t || 0 === t
            ? t
            : t + "px";
        };
      function eA(e, t, r) {
        if (null == r) return "";
        if (void 0 !== r.__emotion_styles) return r;
        switch (typeof r) {
          case "boolean":
            return "";
          case "object":
            if (1 === r.anim)
              return (s = { name: r.name, styles: r.styles, next: s }), r.name;
            if (void 0 !== r.styles) {
              var n = r.next;
              if (void 0 !== n)
                for (; void 0 !== n; )
                  (s = { name: n.name, styles: n.styles, next: s }),
                    (n = n.next);
              return r.styles + ";";
            }
            return (function (e, t, r) {
              var n = "";
              if (Array.isArray(r))
                for (var a = 0; a < r.length; a++) n += eA(e, t, r[a]) + ";";
              else
                for (var i in r) {
                  var o = r[i];
                  if ("object" != typeof o)
                    null != t && void 0 !== t[o]
                      ? (n += i + "{" + t[o] + "}")
                      : eg(o) && (n += eE(i) + ":" + eT(i, o) + ";");
                  else if (
                    Array.isArray(o) &&
                    "string" == typeof o[0] &&
                    (null == t || void 0 === t[o[0]])
                  )
                    for (var s = 0; s < o.length; s++)
                      eg(o[s]) && (n += eE(i) + ":" + eT(i, o[s]) + ";");
                  else {
                    var l = eA(e, t, o);
                    switch (i) {
                      case "animation":
                      case "animationName":
                        n += eE(i) + ":" + l + ";";
                        break;
                      default:
                        n += i + "{" + l + "}";
                    }
                  }
                }
              return n;
            })(e, t, r);
          case "function":
            if (void 0 !== e) {
              var a = s,
                i = r(e);
              return (s = a), eA(e, t, i);
            }
        }
        if (null == t) return r;
        var o = t[r];
        return void 0 !== o ? o : r;
      }
      var eb = /label:\s*([^\s;{]+)\s*(;|$)/g;
      function eD(e, t, r) {
        if (
          1 === e.length &&
          "object" == typeof e[0] &&
          null !== e[0] &&
          void 0 !== e[0].styles
        )
          return e[0];
        var n,
          a = !0,
          i = "";
        s = void 0;
        var o = e[0];
        null == o || void 0 === o.raw
          ? ((a = !1), (i += eA(r, t, o)))
          : (i += o[0]);
        for (var l = 1; l < e.length; l++)
          (i += eA(r, t, e[l])), a && (i += o[l]);
        eb.lastIndex = 0;
        for (var c = ""; null !== (n = eb.exec(i)); ) c += "-" + n[1];
        return {
          name:
            (function (e) {
              for (var t, r = 0, n = 0, a = e.length; a >= 4; ++n, a -= 4)
                (t =
                  (65535 &
                    (t =
                      (255 & e.charCodeAt(n)) |
                      ((255 & e.charCodeAt(++n)) << 8) |
                      ((255 & e.charCodeAt(++n)) << 16) |
                      ((255 & e.charCodeAt(++n)) << 24))) *
                    1540483477 +
                  (((t >>> 16) * 59797) << 16)),
                  (t ^= t >>> 24),
                  (r =
                    ((65535 & t) * 1540483477 + (((t >>> 16) * 59797) << 16)) ^
                    ((65535 & r) * 1540483477 + (((r >>> 16) * 59797) << 16)));
              switch (a) {
                case 3:
                  r ^= (255 & e.charCodeAt(n + 2)) << 16;
                case 2:
                  r ^= (255 & e.charCodeAt(n + 1)) << 8;
                case 1:
                  (r ^= 255 & e.charCodeAt(n)),
                    (r =
                      (65535 & r) * 1540483477 + (((r >>> 16) * 59797) << 16));
              }
              return (
                (r ^= r >>> 13),
                (
                  ((r =
                    (65535 & r) * 1540483477 + (((r >>> 16) * 59797) << 16)) ^
                    (r >>> 15)) >>>
                  0
                ).toString(36)
              );
            })(i) + c,
          styles: i,
          next: s,
        };
      }
      var ey = !!c.useInsertionEffect && c.useInsertionEffect,
        e_ =
          ey ||
          function (e) {
            return e();
          };
      ey || l.useLayoutEffect;
      var eS = l.createContext(
        "undefined" != typeof HTMLElement
          ? (function (e) {
              var t,
                r,
                n,
                a,
                i,
                o,
                s = e.key;
              if ("css" === s) {
                var l = document.querySelectorAll(
                  "style[data-emotion]:not([data-s])"
                );
                Array.prototype.forEach.call(l, function (e) {
                  -1 !== e.getAttribute("data-emotion").indexOf(" ") &&
                    (document.head.appendChild(e),
                    e.setAttribute("data-s", ""));
                });
              }
              var c = e.stylisPlugins || eu,
                u = {},
                p = [];
              (a = e.container || document.head),
                Array.prototype.forEach.call(
                  document.querySelectorAll(
                    'style[data-emotion^="' + s + ' "]'
                  ),
                  function (e) {
                    for (
                      var t = e.getAttribute("data-emotion").split(" "), r = 1;
                      r < t.length;
                      r++
                    )
                      u[t[r]] = !0;
                    p.push(e);
                  }
                );
              var d =
                  ((r = (t = [el, ec].concat(c, [
                    et,
                    ((n = function (e) {
                      o.insert(e);
                    }),
                    function (e) {
                      !e.root && (e = e.return) && n(e);
                    }),
                  ])).length),
                  function (e, n, a, i) {
                    for (var o = "", s = 0; s < r; s++)
                      o += t[s](e, n, a, i) || "";
                    return o;
                  }),
                h = function (e) {
                  var t, r;
                  return ee(
                    ((r = (function e(t, r, n, a, i, o, s, l, c) {
                      for (
                        var u,
                          p = 0,
                          d = 0,
                          h = s,
                          f = 0,
                          m = 0,
                          g = 0,
                          E = 1,
                          T = 1,
                          A = 1,
                          b = 0,
                          D = "",
                          y = i,
                          _ = o,
                          S = a,
                          C = D;
                        T;

                      )
                        switch (((g = b), (b = G()))) {
                          case 40:
                            if (108 != g && 58 == O(C, h - 1)) {
                              -1 != v((C += I(j(b), "&", "&\f")), "&\f") &&
                                (A = -1);
                              break;
                            }
                          case 34:
                          case 39:
                          case 91:
                            C += j(b);
                            break;
                          case 9:
                          case 10:
                          case 13:
                          case 32:
                            C += (function (e) {
                              for (; (F = Y()); )
                                if (F < 33) G();
                                else break;
                              return V(e) > 2 || V(F) > 3 ? "" : " ";
                            })(g);
                            break;
                          case 92:
                            C += (function (e, t) {
                              for (
                                var r;
                                --t &&
                                G() &&
                                !(F < 48) &&
                                !(F > 102) &&
                                (!(F > 57) || !(F < 65)) &&
                                (!(F > 70) || !(F < 97));

                              );
                              return (
                                (r = B + (t < 6 && 32 == Y() && 32 == G())),
                                R(U, e, r)
                              );
                            })(B - 1, 7);
                            continue;
                          case 47:
                            switch (Y()) {
                              case 42:
                              case 47:
                                x(
                                  H(
                                    (u = (function (e, t) {
                                      for (; G(); )
                                        if (e + F === 57) break;
                                        else if (e + F === 84 && 47 === Y())
                                          break;
                                      return (
                                        "/*" +
                                        R(U, t, B - 1) +
                                        "*" +
                                        k(47 === e ? e : G())
                                      );
                                    })(G(), B)),
                                    r,
                                    n,
                                    X,
                                    k(F),
                                    R(u, 2, -2),
                                    0
                                  ),
                                  c
                                );
                                break;
                              default:
                                C += "/";
                            }
                            break;
                          case 123 * E:
                            l[p++] = L(C) * A;
                          case 125 * E:
                          case 59:
                          case 0:
                            switch (b) {
                              case 0:
                              case 125:
                                T = 0;
                              case 59 + d:
                                -1 == A && (C = I(C, /\f/g, "")),
                                  m > 0 &&
                                    L(C) - h &&
                                    x(
                                      m > 32
                                        ? en(C + ";", a, n, h - 1)
                                        : en(I(C, " ", "") + ";", a, n, h - 2),
                                      c
                                    );
                                break;
                              case 59:
                                C += ";";
                              default:
                                if (
                                  (x(
                                    (S = er(
                                      C,
                                      r,
                                      n,
                                      p,
                                      d,
                                      i,
                                      l,
                                      D,
                                      (y = []),
                                      (_ = []),
                                      h
                                    )),
                                    o
                                  ),
                                  123 === b)
                                ) {
                                  if (0 === d) e(C, r, S, S, y, o, h, l, _);
                                  else
                                    switch (
                                      99 === f && 110 === O(C, 3) ? 100 : f
                                    ) {
                                      case 100:
                                      case 108:
                                      case 109:
                                      case 115:
                                        e(
                                          t,
                                          S,
                                          S,
                                          a &&
                                            x(
                                              er(
                                                t,
                                                S,
                                                S,
                                                0,
                                                0,
                                                i,
                                                l,
                                                D,
                                                i,
                                                (y = []),
                                                h
                                              ),
                                              _
                                            ),
                                          i,
                                          _,
                                          h,
                                          l,
                                          a ? y : _
                                        );
                                        break;
                                      default:
                                        e(C, S, S, S, [""], _, 0, l, _);
                                    }
                                }
                            }
                            (p = d = m = 0), (E = A = 1), (D = C = ""), (h = s);
                            break;
                          case 58:
                            (h = 1 + L(C)), (m = g);
                          default:
                            if (E < 1) {
                              if (123 == b) --E;
                              else if (
                                125 == b &&
                                0 == E++ &&
                                125 ==
                                  ((F = B > 0 ? O(U, --B) : 0),
                                  P--,
                                  10 === F && ((P = 1), w--),
                                  F)
                              )
                                continue;
                            }
                            switch (((C += k(b)), b * E)) {
                              case 38:
                                A = d > 0 ? 1 : ((C += "\f"), -1);
                                break;
                              case 44:
                                (l[p++] = (L(C) - 1) * A), (A = 1);
                                break;
                              case 64:
                                45 === Y() && (C += j(G())),
                                  (f = Y()),
                                  (d = h =
                                    L(
                                      (D = C +=
                                        (function (e) {
                                          for (; !V(Y()); ) G();
                                          return R(U, e, B);
                                        })(B))
                                    )),
                                  b++;
                                break;
                              case 45:
                                45 === g && 2 == L(C) && (E = 0);
                            }
                        }
                      return o;
                    })(
                      "",
                      null,
                      null,
                      null,
                      [""],
                      (t = z((t = e))),
                      0,
                      [0],
                      t
                    )),
                    (U = ""),
                    r),
                    d
                  );
                };
              i = function (e, t, r, n) {
                (o = r),
                  h(e ? e + "{" + t.styles + "}" : t.styles),
                  n && (f.inserted[t.name] = !0);
              };
              var f = {
                key: s,
                sheet: new S({
                  key: s,
                  container: a,
                  nonce: e.nonce,
                  speedy: e.speedy,
                  prepend: e.prepend,
                  insertionPoint: e.insertionPoint,
                }),
                nonce: e.nonce,
                inserted: u,
                registered: {},
                insert: i,
              };
              return f.sheet.hydrate(p), f;
            })({ key: "css" })
          : null
      );
      eS.Provider;
      var eC = l.createContext({}),
        ek = function (e, t, r) {
          var n = e.key + "-" + t.name;
          !1 === r &&
            void 0 === e.registered[n] &&
            (e.registered[n] = t.styles);
        },
        eN = function (e, t, r) {
          ek(e, t, r);
          var n = e.key + "-" + t.name;
          if (void 0 === e.inserted[t.name]) {
            var a = t;
            do e.insert(t === a ? "." + n : "", a, e.sheet, !0), (a = a.next);
            while (void 0 !== a);
          }
        },
        eI =
          /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,
        ev = ed(function (e) {
          return (
            eI.test(e) ||
            (111 === e.charCodeAt(0) &&
              110 === e.charCodeAt(1) &&
              91 > e.charCodeAt(2))
          );
        }),
        eO = function (e) {
          return "theme" !== e;
        },
        eR = function (e) {
          return "string" == typeof e && e.charCodeAt(0) > 96 ? ev : eO;
        },
        eL = function (e, t, r) {
          var n;
          if (t) {
            var a = t.shouldForwardProp;
            n =
              e.__emotion_forwardProp && a
                ? function (t) {
                    return e.__emotion_forwardProp(t) && a(t);
                  }
                : a;
          }
          return (
            "function" != typeof n && r && (n = e.__emotion_forwardProp), n
          );
        },
        ex = function (e) {
          var t = e.cache,
            r = e.serialized,
            n = e.isStringTag;
          return (
            ek(t, r, n),
            e_(function () {
              return eN(t, r, n);
            }),
            null
          );
        },
        ew = function e(t, r) {
          var n,
            a,
            i = t.__emotion_real === t,
            o = (i && t.__emotion_base) || t;
          void 0 !== r && ((n = r.label), (a = r.target));
          var s = eL(t, r, i),
            c = s || eR(o),
            u = !c("as");
          return function () {
            var p,
              d = arguments,
              h =
                i && void 0 !== t.__emotion_styles
                  ? t.__emotion_styles.slice(0)
                  : [];
            if (
              (void 0 !== n && h.push("label:" + n + ";"),
              null == d[0] || void 0 === d[0].raw)
            )
              h.push.apply(h, d);
            else {
              var f = d[0];
              h.push(f[0]);
              for (var m = d.length, g = 1; g < m; g++) h.push(d[g], f[g]);
            }
            var E =
              ((p = function (e, t, r) {
                var n,
                  i,
                  p,
                  d = (u && e.as) || o,
                  f = "",
                  m = [],
                  g = e;
                if (null == e.theme) {
                  for (var E in ((g = {}), e)) g[E] = e[E];
                  g.theme = l.useContext(eC);
                }
                "string" == typeof e.className
                  ? ((n = t.registered),
                    (i = e.className),
                    (p = ""),
                    i.split(" ").forEach(function (e) {
                      void 0 !== n[e]
                        ? m.push(n[e] + ";")
                        : e && (p += e + " ");
                    }),
                    (f = p))
                  : null != e.className && (f = e.className + " ");
                var T = eD(h.concat(m), t.registered, g);
                (f += t.key + "-" + T.name), void 0 !== a && (f += " " + a);
                var A = u && void 0 === s ? eR(d) : c,
                  b = {};
                for (var D in e) (!u || "as" !== D) && A(D) && (b[D] = e[D]);
                return (
                  (b.className = f),
                  r && (b.ref = r),
                  l.createElement(
                    l.Fragment,
                    null,
                    l.createElement(ex, {
                      cache: t,
                      serialized: T,
                      isStringTag: "string" == typeof d,
                    }),
                    l.createElement(d, b)
                  )
                );
              }),
              (0, l.forwardRef)(function (e, t) {
                return p(e, (0, l.useContext)(eS), t);
              }));
            return (
              (E.displayName =
                void 0 !== n
                  ? n
                  : "Styled(" +
                    ("string" == typeof o
                      ? o
                      : o.displayName || o.name || "Component") +
                    ")"),
              (E.defaultProps = t.defaultProps),
              (E.__emotion_real = E),
              (E.__emotion_base = o),
              (E.__emotion_styles = h),
              (E.__emotion_forwardProp = s),
              Object.defineProperty(E, "toString", {
                value: function () {
                  return "." + a;
                },
              }),
              (E.withComponent = function (t, n) {
                return e(
                  t,
                  (0, _.Z)({}, r, n, { shouldForwardProp: eL(E, n, !0) })
                ).apply(void 0, h);
              }),
              E
            );
          };
        }.bind(null);
      [
        "a",
        "abbr",
        "address",
        "area",
        "article",
        "aside",
        "audio",
        "b",
        "base",
        "bdi",
        "bdo",
        "big",
        "blockquote",
        "body",
        "br",
        "button",
        "canvas",
        "caption",
        "cite",
        "code",
        "col",
        "colgroup",
        "data",
        "datalist",
        "dd",
        "del",
        "details",
        "dfn",
        "dialog",
        "div",
        "dl",
        "dt",
        "em",
        "embed",
        "fieldset",
        "figcaption",
        "figure",
        "footer",
        "form",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "head",
        "header",
        "hgroup",
        "hr",
        "html",
        "i",
        "iframe",
        "img",
        "input",
        "ins",
        "kbd",
        "keygen",
        "label",
        "legend",
        "li",
        "link",
        "main",
        "map",
        "mark",
        "marquee",
        "menu",
        "menuitem",
        "meta",
        "meter",
        "nav",
        "noscript",
        "object",
        "ol",
        "optgroup",
        "option",
        "output",
        "p",
        "param",
        "picture",
        "pre",
        "progress",
        "q",
        "rp",
        "rt",
        "ruby",
        "s",
        "samp",
        "script",
        "section",
        "select",
        "small",
        "source",
        "span",
        "strong",
        "style",
        "sub",
        "summary",
        "sup",
        "table",
        "tbody",
        "td",
        "textarea",
        "tfoot",
        "th",
        "thead",
        "time",
        "title",
        "tr",
        "track",
        "u",
        "ul",
        "var",
        "video",
        "wbr",
        "circle",
        "clipPath",
        "defs",
        "ellipse",
        "foreignObject",
        "g",
        "image",
        "line",
        "linearGradient",
        "mask",
        "path",
        "pattern",
        "polygon",
        "polyline",
        "radialGradient",
        "rect",
        "stop",
        "svg",
        "text",
        "tspan",
      ].forEach(function (e) {
        ew[e] = ew(e);
      });
      let eP = [];
      var eM = r(8055);
      function eB(e) {
        if ("object" != typeof e || null === e) return !1;
        let t = Object.getPrototypeOf(e);
        return (
          (null === t ||
            t === Object.prototype ||
            null === Object.getPrototypeOf(t)) &&
          !(Symbol.toStringTag in e) &&
          !(Symbol.iterator in e)
        );
      }
      function eF(e, t, r = { clone: !0 }) {
        let n = r.clone ? { ...e } : e;
        return (
          eB(e) &&
            eB(t) &&
            Object.keys(t).forEach((a) => {
              l.isValidElement(t[a]) || (0, eM.iY)(t[a])
                ? (n[a] = t[a])
                : eB(t[a]) &&
                  Object.prototype.hasOwnProperty.call(e, a) &&
                  eB(e[a])
                ? (n[a] = eF(e[a], t[a], r))
                : r.clone
                ? (n[a] = eB(t[a])
                    ? (function e(t) {
                        if (l.isValidElement(t) || (0, eM.iY)(t) || !eB(t))
                          return t;
                        let r = {};
                        return (
                          Object.keys(t).forEach((n) => {
                            r[n] = e(t[n]);
                          }),
                          r
                        );
                      })(t[a])
                    : t[a])
                : (n[a] = t[a]);
            }),
          n
        );
      }
      let eU = (e) => {
        let t = Object.keys(e).map((t) => ({ key: t, val: e[t] })) || [];
        return (
          t.sort((e, t) => e.val - t.val),
          t.reduce((e, t) => ({ ...e, [t.key]: t.val }), {})
        );
      };
      var eH = { borderRadius: 4 };
      let eq = { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 },
        eG = {
          keys: ["xs", "sm", "md", "lg", "xl"],
          up: (e) => `@media (min-width:${eq[e]}px)`,
        },
        eY = {
          containerQueries: (e) => ({
            up: (t) => {
              let r = "number" == typeof t ? t : eq[t] || t;
              return (
                "number" == typeof r && (r = `${r}px`),
                e
                  ? `@container ${e} (min-width:${r})`
                  : `@container (min-width:${r})`
              );
            },
          }),
        };
      function eV(e, t, r) {
        let n = e.theme || {};
        if (Array.isArray(t)) {
          let e = n.breakpoints || eG;
          return t.reduce((n, a, i) => ((n[e.up(e.keys[i])] = r(t[i])), n), {});
        }
        if ("object" == typeof t) {
          let e = n.breakpoints || eG;
          return Object.keys(t).reduce((a, i) => {
            var o;
            if (
              ((o = e.keys),
              "@" === i ||
                (i.startsWith("@") &&
                  (o.some((e) => i.startsWith(`@${e}`)) || i.match(/^@\d/))))
            ) {
              let e = (function (e, t) {
                let r = t.match(/^@([^/]+)?\/?(.+)?$/);
                if (!r) return null;
                let [, n, a] = r,
                  i = Number.isNaN(+n) ? n || 0 : +n;
                return e.containerQueries(a).up(i);
              })(n.containerQueries ? n : eY, i);
              e && (a[e] = r(t[i], i));
            } else
              Object.keys(e.values || eq).includes(i)
                ? (a[e.up(i)] = r(t[i], i))
                : (a[i] = t[i]);
            return a;
          }, {});
        }
        return r(t);
      }
      function ez(e, ...t) {
        let r = new URL(`https://mui.com/production-error/?code=${e}`);
        return (
          t.forEach((e) => r.searchParams.append("args[]", e)),
          `Minified MUI error #${e}; visit ${r} for the full message.`
        );
      }
      function ej(e) {
        if ("string" != typeof e) throw Error(ez(7));
        return e.charAt(0).toUpperCase() + e.slice(1);
      }
      function eW(e, t, r = !0) {
        if (!t || "string" != typeof t) return null;
        if (e && e.vars && r) {
          let r = `vars.${t}`
            .split(".")
            .reduce((e, t) => (e && e[t] ? e[t] : null), e);
          if (null != r) return r;
        }
        return t
          .split(".")
          .reduce((e, t) => (e && null != e[t] ? e[t] : null), e);
      }
      function eQ(e, t, r, n = r) {
        let a;
        return (
          (a =
            "function" == typeof e
              ? e(r)
              : Array.isArray(e)
              ? e[r] || n
              : eW(e, r) || n),
          t && (a = t(a, n, e)),
          a
        );
      }
      var eK = function (e) {
          let {
              prop: t,
              cssProperty: r = e.prop,
              themeKey: n,
              transform: a,
            } = e,
            i = (e) => {
              if (null == e[t]) return null;
              let i = e[t],
                o = eW(e.theme, n) || {};
              return eV(e, i, (e) => {
                let n = eQ(o, a, e);
                return (e === n &&
                  "string" == typeof e &&
                  (n = eQ(o, a, `${t}${"default" === e ? "" : ej(e)}`, e)),
                !1 === r)
                  ? n
                  : { [r]: n };
              });
            };
          return (i.propTypes = {}), (i.filterProps = [t]), i;
        },
        eX = function (e, t) {
          return t ? eF(e, t, { clone: !1 }) : e;
        };
      let e$ = { m: "margin", p: "padding" },
        eZ = {
          t: "Top",
          r: "Right",
          b: "Bottom",
          l: "Left",
          x: ["Left", "Right"],
          y: ["Top", "Bottom"],
        },
        eJ = { marginX: "mx", marginY: "my", paddingX: "px", paddingY: "py" },
        e0 = (function (e) {
          let t = {};
          return (r) => (void 0 === t[r] && (t[r] = e(r)), t[r]);
        })((e) => {
          if (e.length > 2) {
            if (!eJ[e]) return [e];
            e = eJ[e];
          }
          let [t, r] = e.split(""),
            n = e$[t],
            a = eZ[r] || "";
          return Array.isArray(a) ? a.map((e) => n + e) : [n + a];
        }),
        e1 = [
          "m",
          "mt",
          "mr",
          "mb",
          "ml",
          "mx",
          "my",
          "margin",
          "marginTop",
          "marginRight",
          "marginBottom",
          "marginLeft",
          "marginX",
          "marginY",
          "marginInline",
          "marginInlineStart",
          "marginInlineEnd",
          "marginBlock",
          "marginBlockStart",
          "marginBlockEnd",
        ],
        e2 = [
          "p",
          "pt",
          "pr",
          "pb",
          "pl",
          "px",
          "py",
          "padding",
          "paddingTop",
          "paddingRight",
          "paddingBottom",
          "paddingLeft",
          "paddingX",
          "paddingY",
          "paddingInline",
          "paddingInlineStart",
          "paddingInlineEnd",
          "paddingBlock",
          "paddingBlockStart",
          "paddingBlockEnd",
        ],
        e5 = [...e1, ...e2];
      function e3(e, t, r, n) {
        let a = eW(e, t, !0) ?? r;
        return "number" == typeof a || "string" == typeof a
          ? (e) =>
              "string" == typeof e
                ? e
                : "string" == typeof a
                ? `calc(${e} * ${a})`
                : a * e
          : Array.isArray(a)
          ? (e) => {
              if ("string" == typeof e) return e;
              let t = a[Math.abs(e)];
              return e >= 0 ? t : "number" == typeof t ? -t : `-${t}`;
            }
          : "function" == typeof a
          ? a
          : () => void 0;
      }
      function e8(e) {
        return e3(e, "spacing", 8, "spacing");
      }
      function e4(e, t) {
        return "string" == typeof t || null == t ? t : e(t);
      }
      function e6(e, t) {
        let r = e8(e.theme);
        return Object.keys(e)
          .map((n) =>
            (function (e, t, r, n) {
              var a;
              if (!t.includes(r)) return null;
              let i =
                  ((a = e0(r)),
                  (e) => a.reduce((t, r) => ((t[r] = e4(n, e)), t), {})),
                o = e[r];
              return eV(e, o, i);
            })(e, t, n, r)
          )
          .reduce(eX, {});
      }
      function e9(e) {
        return e6(e, e1);
      }
      function e7(e) {
        return e6(e, e2);
      }
      function te(e) {
        return e6(e, e5);
      }
      function tt(e = 8, t = e8({ spacing: e })) {
        if (e.mui) return e;
        let r = (...e) =>
          (0 === e.length ? [1] : e)
            .map((e) => {
              let r = t(e);
              return "number" == typeof r ? `${r}px` : r;
            })
            .join(" ");
        return (r.mui = !0), r;
      }
      (e9.propTypes = {}),
        (e9.filterProps = e1),
        (e7.propTypes = {}),
        (e7.filterProps = e2),
        (te.propTypes = {}),
        (te.filterProps = e5);
      var tr = function (...e) {
        let t = e.reduce(
            (e, t) => (
              t.filterProps.forEach((r) => {
                e[r] = t;
              }),
              e
            ),
            {}
          ),
          r = (e) =>
            Object.keys(e).reduce((r, n) => (t[n] ? eX(r, t[n](e)) : r), {});
        return (
          (r.propTypes = {}),
          (r.filterProps = e.reduce((e, t) => e.concat(t.filterProps), [])),
          r
        );
      };
      function tn(e) {
        return "number" != typeof e ? e : `${e}px solid`;
      }
      function ta(e, t) {
        return eK({ prop: e, themeKey: "borders", transform: t });
      }
      let ti = ta("border", tn),
        to = ta("borderTop", tn),
        ts = ta("borderRight", tn),
        tl = ta("borderBottom", tn),
        tc = ta("borderLeft", tn),
        tu = ta("borderColor"),
        tp = ta("borderTopColor"),
        td = ta("borderRightColor"),
        th = ta("borderBottomColor"),
        tf = ta("borderLeftColor"),
        tm = ta("outline", tn),
        tg = ta("outlineColor"),
        tE = (e) => {
          if (void 0 !== e.borderRadius && null !== e.borderRadius) {
            let t = e3(e.theme, "shape.borderRadius", 4, "borderRadius");
            return eV(e, e.borderRadius, (e) => ({ borderRadius: e4(t, e) }));
          }
          return null;
        };
      (tE.propTypes = {}),
        (tE.filterProps = ["borderRadius"]),
        tr(ti, to, ts, tl, tc, tu, tp, td, th, tf, tE, tm, tg);
      let tT = (e) => {
        if (void 0 !== e.gap && null !== e.gap) {
          let t = e3(e.theme, "spacing", 8, "gap");
          return eV(e, e.gap, (e) => ({ gap: e4(t, e) }));
        }
        return null;
      };
      (tT.propTypes = {}), (tT.filterProps = ["gap"]);
      let tA = (e) => {
        if (void 0 !== e.columnGap && null !== e.columnGap) {
          let t = e3(e.theme, "spacing", 8, "columnGap");
          return eV(e, e.columnGap, (e) => ({ columnGap: e4(t, e) }));
        }
        return null;
      };
      (tA.propTypes = {}), (tA.filterProps = ["columnGap"]);
      let tb = (e) => {
        if (void 0 !== e.rowGap && null !== e.rowGap) {
          let t = e3(e.theme, "spacing", 8, "rowGap");
          return eV(e, e.rowGap, (e) => ({ rowGap: e4(t, e) }));
        }
        return null;
      };
      (tb.propTypes = {}), (tb.filterProps = ["rowGap"]);
      let tD = eK({ prop: "gridColumn" }),
        ty = eK({ prop: "gridRow" }),
        t_ = eK({ prop: "gridAutoFlow" }),
        tS = eK({ prop: "gridAutoColumns" }),
        tC = eK({ prop: "gridAutoRows" }),
        tk = eK({ prop: "gridTemplateColumns" });
      function tN(e, t) {
        return "grey" === t ? t : e;
      }
      function tI(e) {
        return e <= 1 && 0 !== e ? `${100 * e}%` : e;
      }
      tr(
        tT,
        tA,
        tb,
        tD,
        ty,
        t_,
        tS,
        tC,
        tk,
        eK({ prop: "gridTemplateRows" }),
        eK({ prop: "gridTemplateAreas" }),
        eK({ prop: "gridArea" })
      ),
        tr(
          eK({ prop: "color", themeKey: "palette", transform: tN }),
          eK({
            prop: "bgcolor",
            cssProperty: "backgroundColor",
            themeKey: "palette",
            transform: tN,
          }),
          eK({ prop: "backgroundColor", themeKey: "palette", transform: tN })
        );
      let tv = eK({ prop: "width", transform: tI }),
        tO = (e) =>
          void 0 !== e.maxWidth && null !== e.maxWidth
            ? eV(e, e.maxWidth, (t) => {
                let r = e.theme?.breakpoints?.values?.[t] || eq[t];
                return r
                  ? e.theme?.breakpoints?.unit !== "px"
                    ? { maxWidth: `${r}${e.theme.breakpoints.unit}` }
                    : { maxWidth: r }
                  : { maxWidth: tI(t) };
              })
            : null;
      tO.filterProps = ["maxWidth"];
      let tR = eK({ prop: "minWidth", transform: tI }),
        tL = eK({ prop: "height", transform: tI }),
        tx = eK({ prop: "maxHeight", transform: tI }),
        tw = eK({ prop: "minHeight", transform: tI });
      eK({ prop: "size", cssProperty: "width", transform: tI }),
        eK({ prop: "size", cssProperty: "height", transform: tI }),
        tr(tv, tO, tR, tL, tx, tw, eK({ prop: "boxSizing" }));
      var tP = {
        border: { themeKey: "borders", transform: tn },
        borderTop: { themeKey: "borders", transform: tn },
        borderRight: { themeKey: "borders", transform: tn },
        borderBottom: { themeKey: "borders", transform: tn },
        borderLeft: { themeKey: "borders", transform: tn },
        borderColor: { themeKey: "palette" },
        borderTopColor: { themeKey: "palette" },
        borderRightColor: { themeKey: "palette" },
        borderBottomColor: { themeKey: "palette" },
        borderLeftColor: { themeKey: "palette" },
        outline: { themeKey: "borders", transform: tn },
        outlineColor: { themeKey: "palette" },
        borderRadius: { themeKey: "shape.borderRadius", style: tE },
        color: { themeKey: "palette", transform: tN },
        bgcolor: {
          themeKey: "palette",
          cssProperty: "backgroundColor",
          transform: tN,
        },
        backgroundColor: { themeKey: "palette", transform: tN },
        p: { style: e7 },
        pt: { style: e7 },
        pr: { style: e7 },
        pb: { style: e7 },
        pl: { style: e7 },
        px: { style: e7 },
        py: { style: e7 },
        padding: { style: e7 },
        paddingTop: { style: e7 },
        paddingRight: { style: e7 },
        paddingBottom: { style: e7 },
        paddingLeft: { style: e7 },
        paddingX: { style: e7 },
        paddingY: { style: e7 },
        paddingInline: { style: e7 },
        paddingInlineStart: { style: e7 },
        paddingInlineEnd: { style: e7 },
        paddingBlock: { style: e7 },
        paddingBlockStart: { style: e7 },
        paddingBlockEnd: { style: e7 },
        m: { style: e9 },
        mt: { style: e9 },
        mr: { style: e9 },
        mb: { style: e9 },
        ml: { style: e9 },
        mx: { style: e9 },
        my: { style: e9 },
        margin: { style: e9 },
        marginTop: { style: e9 },
        marginRight: { style: e9 },
        marginBottom: { style: e9 },
        marginLeft: { style: e9 },
        marginX: { style: e9 },
        marginY: { style: e9 },
        marginInline: { style: e9 },
        marginInlineStart: { style: e9 },
        marginInlineEnd: { style: e9 },
        marginBlock: { style: e9 },
        marginBlockStart: { style: e9 },
        marginBlockEnd: { style: e9 },
        displayPrint: {
          cssProperty: !1,
          transform: (e) => ({ "@media print": { display: e } }),
        },
        display: {},
        overflow: {},
        textOverflow: {},
        visibility: {},
        whiteSpace: {},
        flexBasis: {},
        flexDirection: {},
        flexWrap: {},
        justifyContent: {},
        alignItems: {},
        alignContent: {},
        order: {},
        flex: {},
        flexGrow: {},
        flexShrink: {},
        alignSelf: {},
        justifyItems: {},
        justifySelf: {},
        gap: { style: tT },
        rowGap: { style: tb },
        columnGap: { style: tA },
        gridColumn: {},
        gridRow: {},
        gridAutoFlow: {},
        gridAutoColumns: {},
        gridAutoRows: {},
        gridTemplateColumns: {},
        gridTemplateRows: {},
        gridTemplateAreas: {},
        gridArea: {},
        position: {},
        zIndex: { themeKey: "zIndex" },
        top: {},
        right: {},
        bottom: {},
        left: {},
        boxShadow: { themeKey: "shadows" },
        width: { transform: tI },
        maxWidth: { style: tO },
        minWidth: { transform: tI },
        height: { transform: tI },
        maxHeight: { transform: tI },
        minHeight: { transform: tI },
        boxSizing: {},
        font: { themeKey: "font" },
        fontFamily: { themeKey: "typography" },
        fontSize: { themeKey: "typography" },
        fontStyle: { themeKey: "typography" },
        fontWeight: { themeKey: "typography" },
        letterSpacing: {},
        textTransform: {},
        lineHeight: {},
        textAlign: {},
        typography: { cssProperty: !1, themeKey: "typography" },
      };
      let tM = (function () {
        function e(e, t, r, n) {
          let a = { [e]: t, theme: r },
            i = n[e];
          if (!i) return { [e]: t };
          let { cssProperty: o = e, themeKey: s, transform: l, style: c } = i;
          if (null == t) return null;
          if ("typography" === s && "inherit" === t) return { [e]: t };
          let u = eW(r, s) || {};
          return c
            ? c(a)
            : eV(a, t, (t) => {
                let r = eQ(u, l, t);
                return (t === r &&
                  "string" == typeof t &&
                  (r = eQ(u, l, `${e}${"default" === t ? "" : ej(t)}`, t)),
                !1 === o)
                  ? r
                  : { [o]: r };
              });
        }
        return function t(r) {
          let { sx: n, theme: a = {} } = r || {};
          if (!n) return null;
          let i = a.unstable_sxConfig ?? tP;
          function o(r) {
            var n;
            let o = r;
            if ("function" == typeof r) o = r(a);
            else if ("object" != typeof r) return r;
            if (!o) return null;
            let s = (function (e = {}) {
                return (
                  e.keys?.reduce((t, r) => ((t[e.up(r)] = {}), t), {}) || {}
                );
              })(a.breakpoints),
              l = Object.keys(s),
              c = s;
            return (
              Object.keys(o).forEach((r) => {
                var n;
                let s = "function" == typeof (n = o[r]) ? n(a) : n;
                if (null != s) {
                  if ("object" == typeof s) {
                    if (i[r]) c = eX(c, e(r, s, a, i));
                    else {
                      let e = eV({ theme: a }, s, (e) => ({ [r]: e }));
                      (function (...e) {
                        let t = new Set(
                          e.reduce((e, t) => e.concat(Object.keys(t)), [])
                        );
                        return e.every((e) => t.size === Object.keys(e).length);
                      })(e, s)
                        ? (c[r] = t({ sx: s, theme: a }))
                        : (c = eX(c, e));
                    }
                  } else c = eX(c, e(r, s, a, i));
                }
              }),
              (function (e, t) {
                if (!e.containerQueries) return t;
                let r = Object.keys(t)
                  .filter((e) => e.startsWith("@container"))
                  .sort((e, t) => {
                    let r = /min-width:\s*([0-9.]+)/;
                    return +(e.match(r)?.[1] || 0) - +(t.match(r)?.[1] || 0);
                  });
                return r.length
                  ? r.reduce(
                      (e, r) => {
                        let n = t[r];
                        return delete e[r], (e[r] = n), e;
                      },
                      { ...t }
                    )
                  : t;
              })(
                a,
                ((n = c),
                l.reduce((e, t) => {
                  let r = e[t];
                  return (r && 0 !== Object.keys(r).length) || delete e[t], e;
                }, n))
              )
            );
          }
          return Array.isArray(n) ? n.map(o) : o(n);
        };
      })();
      function tB(e, t) {
        if (this.vars) {
          if (
            !this.colorSchemes?.[e] ||
            "function" != typeof this.getColorSchemeSelector
          )
            return {};
          let r = this.getColorSchemeSelector(e);
          return "&" === r
            ? t
            : ((r.includes("data-") || r.includes(".")) &&
                (r = `*:where(${r.replace(/\s*&$/, "")}) &`),
              { [r]: t });
        }
        return this.palette.mode === e ? t : {};
      }
      tM.filterProps = ["sx"];
      var tF = function (e = {}, ...t) {
        let {
            breakpoints: r = {},
            palette: n = {},
            spacing: a,
            shape: i = {},
            ...o
          } = e,
          s = (function (e) {
            let {
                values: t = { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 },
                unit: r = "px",
                step: n = 5,
                ...a
              } = e,
              i = eU(t),
              o = Object.keys(i);
            function s(e) {
              let n = "number" == typeof t[e] ? t[e] : e;
              return `@media (min-width:${n}${r})`;
            }
            function l(e) {
              let a = "number" == typeof t[e] ? t[e] : e;
              return `@media (max-width:${a - n / 100}${r})`;
            }
            function c(e, a) {
              let i = o.indexOf(a);
              return `@media (min-width:${
                "number" == typeof t[e] ? t[e] : e
              }${r}) and (max-width:${
                (-1 !== i && "number" == typeof t[o[i]] ? t[o[i]] : a) - n / 100
              }${r})`;
            }
            return {
              keys: o,
              values: i,
              up: s,
              down: l,
              between: c,
              only: function (e) {
                return o.indexOf(e) + 1 < o.length
                  ? c(e, o[o.indexOf(e) + 1])
                  : s(e);
              },
              not: function (e) {
                let t = o.indexOf(e);
                return 0 === t
                  ? s(o[1])
                  : t === o.length - 1
                  ? l(o[t])
                  : c(e, o[o.indexOf(e) + 1]).replace(
                      "@media",
                      "@media not all and"
                    );
              },
              unit: r,
              ...a,
            };
          })(r),
          l = tt(a),
          c = eF(
            {
              breakpoints: s,
              direction: "ltr",
              components: {},
              palette: { mode: "light", ...n },
              spacing: l,
              shape: { ...eH, ...i },
            },
            o
          );
        return (
          ((c = (function (e) {
            let t = (e, t) =>
              e.replace("@media", t ? `@container ${t}` : "@container");
            function r(r, n) {
              (r.up = (...r) => t(e.breakpoints.up(...r), n)),
                (r.down = (...r) => t(e.breakpoints.down(...r), n)),
                (r.between = (...r) => t(e.breakpoints.between(...r), n)),
                (r.only = (...r) => t(e.breakpoints.only(...r), n)),
                (r.not = (...r) => {
                  let a = t(e.breakpoints.not(...r), n);
                  return a.includes("not all and")
                    ? a
                        .replace("not all and ", "")
                        .replace("min-width:", "width<")
                        .replace("max-width:", "width>")
                        .replace("and", "or")
                    : a;
                });
            }
            let n = {},
              a = (e) => (r(n, e), n);
            return r(a), { ...e, containerQueries: a };
          })(c)).applyStyles = tB),
          ((c = t.reduce((e, t) => eF(e, t), c)).unstable_sxConfig = {
            ...tP,
            ...o?.unstable_sxConfig,
          }),
          (c.unstable_sx = function (e) {
            return tM({ sx: e, theme: this });
          }),
          c
        );
      };
      function tU(e) {
        let { variants: t, ...r } = e,
          n = { variants: t, style: ((eP[0] = r), eD(eP)), isProcessed: !0 };
        return (
          n.style === r ||
            (t &&
              t.forEach((e) => {
                if ("function" != typeof e.style) {
                  var t;
                  e.style = ((t = e.style), (eP[0] = t), eD(eP));
                }
              })),
          n
        );
      }
      let tH = tF();
      function tq(e) {
        return "ownerState" !== e && "theme" !== e && "sx" !== e && "as" !== e;
      }
      function tG(e, t) {
        let r = "function" == typeof t ? t(e) : t;
        if (Array.isArray(r)) return r.flatMap((t) => tG(e, t));
        if (Array.isArray(r?.variants)) {
          let t;
          if (r.isProcessed) t = r.style;
          else {
            let { variants: e, ...n } = r;
            t = n;
          }
          return tY(e, r.variants, [t]);
        }
        return r?.isProcessed ? r.style : r;
      }
      function tY(e, t, r = []) {
        let n;
        e: for (let a = 0; a < t.length; a += 1) {
          let i = t[a];
          if ("function" == typeof i.props) {
            if (
              ((n ??= { ...e, ...e.ownerState, ownerState: e.ownerState }),
              !i.props(n))
            )
              continue;
          } else
            for (let t in i.props)
              if (e[t] !== i.props[t] && e.ownerState?.[t] !== i.props[t])
                continue e;
          "function" == typeof i.style
            ? ((n ??= { ...e, ...e.ownerState, ownerState: e.ownerState }),
              r.push(i.style(n)))
            : r.push(i.style);
        }
        return r;
      }
      function tV(e, t = 0, r = 1) {
        return (function (
          e,
          t = Number.MIN_SAFE_INTEGER,
          r = Number.MAX_SAFE_INTEGER
        ) {
          return Math.max(t, Math.min(e, r));
        })(e, t, r);
      }
      function tz(e) {
        let t;
        if (e.type) return e;
        if ("#" === e.charAt(0))
          return tz(
            (function (e) {
              e = e.slice(1);
              let t = RegExp(`.{1,${e.length >= 6 ? 2 : 1}}`, "g"),
                r = e.match(t);
              return (
                r && 1 === r[0].length && (r = r.map((e) => e + e)),
                r
                  ? `rgb${4 === r.length ? "a" : ""}(${r
                      .map((e, t) =>
                        t < 3
                          ? parseInt(e, 16)
                          : Math.round((parseInt(e, 16) / 255) * 1e3) / 1e3
                      )
                      .join(", ")})`
                  : ""
              );
            })(e)
          );
        let r = e.indexOf("("),
          n = e.substring(0, r);
        if (!["rgb", "rgba", "hsl", "hsla", "color"].includes(n))
          throw Error(ez(9, e));
        let a = e.substring(r + 1, e.length - 1);
        if ("color" === n) {
          if (
            ((t = (a = a.split(" ")).shift()),
            4 === a.length && "/" === a[3].charAt(0) && (a[3] = a[3].slice(1)),
            ![
              "srgb",
              "display-p3",
              "a98-rgb",
              "prophoto-rgb",
              "rec-2020",
            ].includes(t))
          )
            throw Error(ez(10, t));
        } else a = a.split(",");
        return {
          type: n,
          values: (a = a.map((e) => parseFloat(e))),
          colorSpace: t,
        };
      }
      let tj = (e) => {
          let t = tz(e);
          return t.values
            .slice(0, 3)
            .map((e, r) => (t.type.includes("hsl") && 0 !== r ? `${e}%` : e))
            .join(" ");
        },
        tW = (e, t) => {
          try {
            return tj(e);
          } catch (t) {
            return e;
          }
        };
      function tQ(e) {
        let { type: t, colorSpace: r } = e,
          { values: n } = e;
        return (
          t.includes("rgb")
            ? (n = n.map((e, t) => (t < 3 ? parseInt(e, 10) : e)))
            : t.includes("hsl") && ((n[1] = `${n[1]}%`), (n[2] = `${n[2]}%`)),
          (n = t.includes("color") ? `${r} ${n.join(" ")}` : `${n.join(", ")}`),
          `${t}(${n})`
        );
      }
      function tK(e) {
        let { values: t } = (e = tz(e)),
          r = t[0],
          n = t[1] / 100,
          a = t[2] / 100,
          i = n * Math.min(a, 1 - a),
          o = (e, t = (e + r / 30) % 12) =>
            a - i * Math.max(Math.min(t - 3, 9 - t, 1), -1),
          s = "rgb",
          l = [
            Math.round(255 * o(0)),
            Math.round(255 * o(8)),
            Math.round(255 * o(4)),
          ];
        return (
          "hsla" === e.type && ((s += "a"), l.push(t[3])),
          tQ({ type: s, values: l })
        );
      }
      function tX(e) {
        let t =
          "hsl" === (e = tz(e)).type || "hsla" === e.type
            ? tz(tK(e)).values
            : e.values;
        return Number(
          (
            0.2126 *
              (t = t.map(
                (t) => (
                  "color" !== e.type && (t /= 255),
                  t <= 0.03928 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4
                )
              ))[0] +
            0.7152 * t[1] +
            0.0722 * t[2]
          ).toFixed(3)
        );
      }
      function t$(e, t, r) {
        try {
          var n, a;
          return (
            (n = e),
            (a = t),
            (n = tz(n)),
            (a = tV(a)),
            ("rgb" === n.type || "hsl" === n.type) && (n.type += "a"),
            "color" === n.type ? (n.values[3] = `/${a}`) : (n.values[3] = a),
            tQ(n)
          );
        } catch (t) {
          return e;
        }
      }
      function tZ(e, t) {
        if (((e = tz(e)), (t = tV(t)), e.type.includes("hsl")))
          e.values[2] *= 1 - t;
        else if (e.type.includes("rgb") || e.type.includes("color"))
          for (let r = 0; r < 3; r += 1) e.values[r] *= 1 - t;
        return tQ(e);
      }
      function tJ(e, t, r) {
        try {
          return tZ(e, t);
        } catch (t) {
          return e;
        }
      }
      function t0(e, t) {
        if (((e = tz(e)), (t = tV(t)), e.type.includes("hsl")))
          e.values[2] += (100 - e.values[2]) * t;
        else if (e.type.includes("rgb"))
          for (let r = 0; r < 3; r += 1) e.values[r] += (255 - e.values[r]) * t;
        else if (e.type.includes("color"))
          for (let r = 0; r < 3; r += 1) e.values[r] += (1 - e.values[r]) * t;
        return tQ(e);
      }
      function t1(e, t, r) {
        try {
          return t0(e, t);
        } catch (t) {
          return e;
        }
      }
      function t2(e, t, r) {
        try {
          return (function (e, t = 0.15) {
            return tX(e) > 0.5 ? tZ(e, t) : t0(e, t);
          })(e, t);
        } catch (t) {
          return e;
        }
      }
      var t5 = { black: "#000", white: "#fff" },
        t3 = {
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#eeeeee",
          300: "#e0e0e0",
          400: "#bdbdbd",
          500: "#9e9e9e",
          600: "#757575",
          700: "#616161",
          800: "#424242",
          900: "#212121",
          A100: "#f5f5f5",
          A200: "#eeeeee",
          A400: "#bdbdbd",
          A700: "#616161",
        },
        t8 = {
          50: "#f3e5f5",
          100: "#e1bee7",
          200: "#ce93d8",
          300: "#ba68c8",
          400: "#ab47bc",
          500: "#9c27b0",
          600: "#8e24aa",
          700: "#7b1fa2",
          800: "#6a1b9a",
          900: "#4a148c",
          A100: "#ea80fc",
          A200: "#e040fb",
          A400: "#d500f9",
          A700: "#aa00ff",
        },
        t4 = {
          50: "#ffebee",
          100: "#ffcdd2",
          200: "#ef9a9a",
          300: "#e57373",
          400: "#ef5350",
          500: "#f44336",
          600: "#e53935",
          700: "#d32f2f",
          800: "#c62828",
          900: "#b71c1c",
          A100: "#ff8a80",
          A200: "#ff5252",
          A400: "#ff1744",
          A700: "#d50000",
        },
        t6 = {
          50: "#fff3e0",
          100: "#ffe0b2",
          200: "#ffcc80",
          300: "#ffb74d",
          400: "#ffa726",
          500: "#ff9800",
          600: "#fb8c00",
          700: "#f57c00",
          800: "#ef6c00",
          900: "#e65100",
          A100: "#ffd180",
          A200: "#ffab40",
          A400: "#ff9100",
          A700: "#ff6d00",
        },
        t9 = {
          50: "#e3f2fd",
          100: "#bbdefb",
          200: "#90caf9",
          300: "#64b5f6",
          400: "#42a5f5",
          500: "#2196f3",
          600: "#1e88e5",
          700: "#1976d2",
          800: "#1565c0",
          900: "#0d47a1",
          A100: "#82b1ff",
          A200: "#448aff",
          A400: "#2979ff",
          A700: "#2962ff",
        },
        t7 = {
          50: "#e1f5fe",
          100: "#b3e5fc",
          200: "#81d4fa",
          300: "#4fc3f7",
          400: "#29b6f6",
          500: "#03a9f4",
          600: "#039be5",
          700: "#0288d1",
          800: "#0277bd",
          900: "#01579b",
          A100: "#80d8ff",
          A200: "#40c4ff",
          A400: "#00b0ff",
          A700: "#0091ea",
        },
        re = {
          50: "#e8f5e9",
          100: "#c8e6c9",
          200: "#a5d6a7",
          300: "#81c784",
          400: "#66bb6a",
          500: "#4caf50",
          600: "#43a047",
          700: "#388e3c",
          800: "#2e7d32",
          900: "#1b5e20",
          A100: "#b9f6ca",
          A200: "#69f0ae",
          A400: "#00e676",
          A700: "#00c853",
        };
      function rt() {
        return {
          text: {
            primary: "rgba(0, 0, 0, 0.87)",
            secondary: "rgba(0, 0, 0, 0.6)",
            disabled: "rgba(0, 0, 0, 0.38)",
          },
          divider: "rgba(0, 0, 0, 0.12)",
          background: { paper: t5.white, default: t5.white },
          action: {
            active: "rgba(0, 0, 0, 0.54)",
            hover: "rgba(0, 0, 0, 0.04)",
            hoverOpacity: 0.04,
            selected: "rgba(0, 0, 0, 0.08)",
            selectedOpacity: 0.08,
            disabled: "rgba(0, 0, 0, 0.26)",
            disabledBackground: "rgba(0, 0, 0, 0.12)",
            disabledOpacity: 0.38,
            focus: "rgba(0, 0, 0, 0.12)",
            focusOpacity: 0.12,
            activatedOpacity: 0.12,
          },
        };
      }
      let rr = rt();
      function rn() {
        return {
          text: {
            primary: t5.white,
            secondary: "rgba(255, 255, 255, 0.7)",
            disabled: "rgba(255, 255, 255, 0.5)",
            icon: "rgba(255, 255, 255, 0.5)",
          },
          divider: "rgba(255, 255, 255, 0.12)",
          background: { paper: "#121212", default: "#121212" },
          action: {
            active: t5.white,
            hover: "rgba(255, 255, 255, 0.08)",
            hoverOpacity: 0.08,
            selected: "rgba(255, 255, 255, 0.16)",
            selectedOpacity: 0.16,
            disabled: "rgba(255, 255, 255, 0.3)",
            disabledBackground: "rgba(255, 255, 255, 0.12)",
            disabledOpacity: 0.38,
            focus: "rgba(255, 255, 255, 0.12)",
            focusOpacity: 0.12,
            activatedOpacity: 0.24,
          },
        };
      }
      let ra = rn();
      function ri(e, t, r, n) {
        let a = n.light || n,
          i = n.dark || 1.5 * n;
        e[t] ||
          (e.hasOwnProperty(r)
            ? (e[t] = e[r])
            : "light" === t
            ? (e.light = t0(e.main, a))
            : "dark" === t && (e.dark = tZ(e.main, i)));
      }
      function ro(e) {
        let t;
        let {
            mode: r = "light",
            contrastThreshold: n = 3,
            tonalOffset: a = 0.2,
            ...i
          } = e,
          o =
            e.primary ||
            (function () {
              let e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : "light";
              return "dark" === e
                ? { main: t9[200], light: t9[50], dark: t9[400] }
                : { main: t9[700], light: t9[400], dark: t9[800] };
            })(r),
          s =
            e.secondary ||
            (function () {
              let e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : "light";
              return "dark" === e
                ? { main: t8[200], light: t8[50], dark: t8[400] }
                : { main: t8[500], light: t8[300], dark: t8[700] };
            })(r),
          l =
            e.error ||
            (function () {
              let e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : "light";
              return "dark" === e
                ? { main: t4[500], light: t4[300], dark: t4[700] }
                : { main: t4[700], light: t4[400], dark: t4[800] };
            })(r),
          c =
            e.info ||
            (function () {
              let e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : "light";
              return "dark" === e
                ? { main: t7[400], light: t7[300], dark: t7[700] }
                : { main: t7[700], light: t7[500], dark: t7[900] };
            })(r),
          u =
            e.success ||
            (function () {
              let e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : "light";
              return "dark" === e
                ? { main: re[400], light: re[300], dark: re[700] }
                : { main: re[800], light: re[500], dark: re[900] };
            })(r),
          p =
            e.warning ||
            (function () {
              let e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : "light";
              return "dark" === e
                ? { main: t6[400], light: t6[300], dark: t6[700] }
                : { main: "#ed6c02", light: t6[500], dark: t6[900] };
            })(r);
        function d(e) {
          return (function (e, t) {
            let r = tX(e),
              n = tX(t);
            return (Math.max(r, n) + 0.05) / (Math.min(r, n) + 0.05);
          })(e, ra.text.primary) >= n
            ? ra.text.primary
            : rr.text.primary;
        }
        let h = (e) => {
          let {
            color: t,
            name: r,
            mainShade: n = 500,
            lightShade: i = 300,
            darkShade: o = 700,
          } = e;
          if (
            (!(t = { ...t }).main && t[n] && (t.main = t[n]),
            !t.hasOwnProperty("main"))
          )
            throw Error(ez(11, r ? " (".concat(r, ")") : "", n));
          if ("string" != typeof t.main)
            throw Error(
              ez(12, r ? " (".concat(r, ")") : "", JSON.stringify(t.main))
            );
          return (
            ri(t, "light", i, a),
            ri(t, "dark", o, a),
            t.contrastText || (t.contrastText = d(t.main)),
            t
          );
        };
        return (
          "light" === r ? (t = rt()) : "dark" === r && (t = rn()),
          eF(
            {
              common: { ...t5 },
              mode: r,
              primary: h({ color: o, name: "primary" }),
              secondary: h({
                color: s,
                name: "secondary",
                mainShade: "A400",
                lightShade: "A200",
                darkShade: "A700",
              }),
              error: h({ color: l, name: "error" }),
              warning: h({ color: p, name: "warning" }),
              info: h({ color: c, name: "info" }),
              success: h({ color: u, name: "success" }),
              grey: t3,
              contrastThreshold: n,
              getContrastText: d,
              augmentColor: h,
              tonalOffset: a,
              ...t,
            },
            i
          )
        );
      }
      let rs = (e, t, r, n = []) => {
          let a = e;
          t.forEach((e, i) => {
            i === t.length - 1
              ? Array.isArray(a)
                ? (a[Number(e)] = r)
                : a && "object" == typeof a && (a[e] = r)
              : a &&
                "object" == typeof a &&
                (a[e] || (a[e] = n.includes(e) ? [] : {}), (a = a[e]));
          });
        },
        rl = (e, t, r) => {
          !(function e(n, a = [], i = []) {
            Object.entries(n).forEach(([n, o]) => {
              (r && (!r || r([...a, n]))) ||
                null == o ||
                ("object" == typeof o && Object.keys(o).length > 0
                  ? e(o, [...a, n], Array.isArray(o) ? [...i, n] : i)
                  : t([...a, n], o, i));
            });
          })(e);
        },
        rc = (e, t) =>
          "number" == typeof t
            ? ["lineHeight", "fontWeight", "opacity", "zIndex"].some((t) =>
                e.includes(t)
              ) || e[e.length - 1].toLowerCase().includes("opacity")
              ? t
              : `${t}px`
            : t;
      function ru(e, t) {
        let { prefix: r, shouldSkipGeneratingVar: n } = t || {},
          a = {},
          i = {},
          o = {};
        return (
          rl(
            e,
            (e, t, s) => {
              if (
                ("string" == typeof t || "number" == typeof t) &&
                (!n || !n(e, t))
              ) {
                let n = `--${r ? `${r}-` : ""}${e.join("-")}`,
                  l = rc(e, t);
                Object.assign(a, { [n]: l }),
                  rs(i, e, `var(${n})`, s),
                  rs(o, e, `var(${n}, ${l})`, s);
              }
            },
            (e) => "vars" === e[0]
          ),
          { css: a, vars: i, varsWithDefaults: o }
        );
      }
      var rp = function (e, t = {}) {
        let {
            getSelector: r = function (t, r) {
              let n = a;
              if (
                ("class" === a && (n = ".%s"),
                "data" === a && (n = "[data-%s]"),
                a?.startsWith("data-") &&
                  !a.includes("%s") &&
                  (n = `[${a}="%s"]`),
                t)
              ) {
                if ("media" === n) {
                  if (e.defaultColorScheme === t) return ":root";
                  let n = i[t]?.palette?.mode || t;
                  return {
                    [`@media (prefers-color-scheme: ${n})`]: { ":root": r },
                  };
                }
                if (n)
                  return e.defaultColorScheme === t
                    ? `:root, ${n.replace("%s", String(t))}`
                    : n.replace("%s", String(t));
              }
              return ":root";
            },
            disableCssColorScheme: n,
            colorSchemeSelector: a,
          } = t,
          {
            colorSchemes: i = {},
            components: o,
            defaultColorScheme: s = "light",
            ...l
          } = e,
          { vars: c, css: u, varsWithDefaults: p } = ru(l, t),
          d = p,
          h = {},
          { [s]: f, ...m } = i;
        if (
          (Object.entries(m || {}).forEach(([e, r]) => {
            let { vars: n, css: a, varsWithDefaults: i } = ru(r, t);
            (d = eF(d, i)), (h[e] = { css: a, vars: n });
          }),
          f)
        ) {
          let { css: e, vars: r, varsWithDefaults: n } = ru(f, t);
          (d = eF(d, n)), (h[s] = { css: e, vars: r });
        }
        return {
          vars: d,
          generateThemeVars: () => {
            let e = { ...c };
            return (
              Object.entries(h).forEach(([, { vars: t }]) => {
                e = eF(e, t);
              }),
              e
            );
          },
          generateStyleSheets: () => {
            let t = [],
              a = e.defaultColorScheme || "light";
            function o(e, r) {
              Object.keys(r).length &&
                t.push("string" == typeof e ? { [e]: { ...r } } : e);
            }
            o(r(void 0, { ...u }), u);
            let { [a]: s, ...l } = h;
            if (s) {
              let { css: e } = s,
                t = i[a]?.palette?.mode,
                l = !n && t ? { colorScheme: t, ...e } : { ...e };
              o(r(a, { ...l }), l);
            }
            return (
              Object.entries(l).forEach(([e, { css: t }]) => {
                let a = i[e]?.palette?.mode,
                  s = !n && a ? { colorScheme: a, ...t } : { ...t };
                o(r(e, { ...s }), s);
              }),
              t
            );
          },
        };
      };
      let rd = { textTransform: "uppercase" },
        rh = '"Roboto", "Helvetica", "Arial", sans-serif';
      function rf() {
        for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
          t[r] = arguments[r];
        return [
          ""
            .concat(t[0], "px ")
            .concat(t[1], "px ")
            .concat(t[2], "px ")
            .concat(t[3], "px rgba(0,0,0,")
            .concat(0.2, ")"),
          ""
            .concat(t[4], "px ")
            .concat(t[5], "px ")
            .concat(t[6], "px ")
            .concat(t[7], "px rgba(0,0,0,")
            .concat(0.14, ")"),
          ""
            .concat(t[8], "px ")
            .concat(t[9], "px ")
            .concat(t[10], "px ")
            .concat(t[11], "px rgba(0,0,0,")
            .concat(0.12, ")"),
        ].join(",");
      }
      let rm = [
          "none",
          rf(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0),
          rf(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0),
          rf(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0),
          rf(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0),
          rf(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0),
          rf(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0),
          rf(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1),
          rf(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2),
          rf(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2),
          rf(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3),
          rf(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3),
          rf(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4),
          rf(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4),
          rf(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4),
          rf(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5),
          rf(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5),
          rf(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5),
          rf(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6),
          rf(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6),
          rf(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7),
          rf(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7),
          rf(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7),
          rf(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8),
          rf(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8),
        ],
        rg = {
          easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
          easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
          easeIn: "cubic-bezier(0.4, 0, 1, 1)",
          sharp: "cubic-bezier(0.4, 0, 0.6, 1)",
        },
        rE = {
          shortest: 150,
          shorter: 200,
          short: 250,
          standard: 300,
          complex: 375,
          enteringScreen: 225,
          leavingScreen: 195,
        };
      function rT(e) {
        return "".concat(Math.round(e), "ms");
      }
      function rA(e) {
        if (!e) return 0;
        let t = e / 36;
        return Math.min(Math.round((4 + 15 * t ** 0.25 + t / 5) * 10), 3e3);
      }
      var rb = {
        mobileStepper: 1e3,
        fab: 1050,
        speedDial: 1050,
        appBar: 1100,
        drawer: 1200,
        modal: 1300,
        snackbar: 1400,
        tooltip: 1500,
      };
      function rD() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t = { ...e };
        return (
          !(function e(t) {
            let r = Object.entries(t);
            for (let n = 0; n < r.length; n++) {
              let [a, i] = r[n];
              !(
                eB(i) ||
                void 0 === i ||
                "string" == typeof i ||
                "boolean" == typeof i ||
                "number" == typeof i ||
                Array.isArray(i)
              ) || a.startsWith("unstable_")
                ? delete t[a]
                : eB(i) && ((t[a] = { ...i }), e(t[a]));
            }
          })(t),
          "import { unstable_createBreakpoints as createBreakpoints, createTransitions } from '@mui/material/styles';\n\nconst theme = ".concat(
            JSON.stringify(t, null, 2),
            ";\n\ntheme.breakpoints = createBreakpoints(theme.breakpoints || {});\ntheme.transitions = createTransitions(theme.transitions || {});\n\nexport default theme;"
          )
        );
      }
      var ry = function () {
        let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        for (
          var t, r = arguments.length, n = Array(r > 1 ? r - 1 : 0), a = 1;
          a < r;
          a++
        )
          n[a - 1] = arguments[a];
        let {
          breakpoints: i,
          mixins: o = {},
          spacing: s,
          palette: l = {},
          transitions: c = {},
          typography: u = {},
          shape: p,
          ...d
        } = e;
        if (e.vars) throw Error(ez(20));
        let h = ro(l),
          f = tF(e),
          m = eF(f, {
            mixins: {
              toolbar: {
                minHeight: 56,
                [(t = f.breakpoints).up("xs")]: {
                  "@media (orientation: landscape)": { minHeight: 48 },
                },
                [t.up("sm")]: { minHeight: 64 },
              },
              ...o,
            },
            palette: h,
            shadows: rm.slice(),
            typography: (function (e, t) {
              let {
                  fontFamily: r = rh,
                  fontSize: n = 14,
                  fontWeightLight: a = 300,
                  fontWeightRegular: i = 400,
                  fontWeightMedium: o = 500,
                  fontWeightBold: s = 700,
                  htmlFontSize: l = 16,
                  allVariants: c,
                  pxToRem: u,
                  ...p
                } = "function" == typeof t ? t(e) : t,
                d = n / 14,
                h = u || ((e) => "".concat((e / l) * d, "rem")),
                f = (e, t, n, a, i) => ({
                  fontFamily: r,
                  fontWeight: e,
                  fontSize: h(t),
                  lineHeight: n,
                  ...(r === rh
                    ? {
                        letterSpacing: "".concat(
                          Math.round((a / t) * 1e5) / 1e5,
                          "em"
                        ),
                      }
                    : {}),
                  ...i,
                  ...c,
                }),
                m = {
                  h1: f(a, 96, 1.167, -1.5),
                  h2: f(a, 60, 1.2, -0.5),
                  h3: f(i, 48, 1.167, 0),
                  h4: f(i, 34, 1.235, 0.25),
                  h5: f(i, 24, 1.334, 0),
                  h6: f(o, 20, 1.6, 0.15),
                  subtitle1: f(i, 16, 1.75, 0.15),
                  subtitle2: f(o, 14, 1.57, 0.1),
                  body1: f(i, 16, 1.5, 0.15),
                  body2: f(i, 14, 1.43, 0.15),
                  button: f(o, 14, 1.75, 0.4, rd),
                  caption: f(i, 12, 1.66, 0.4),
                  overline: f(i, 12, 2.66, 1, rd),
                  inherit: {
                    fontFamily: "inherit",
                    fontWeight: "inherit",
                    fontSize: "inherit",
                    lineHeight: "inherit",
                    letterSpacing: "inherit",
                  },
                };
              return eF(
                {
                  htmlFontSize: l,
                  pxToRem: h,
                  fontFamily: r,
                  fontSize: n,
                  fontWeightLight: a,
                  fontWeightRegular: i,
                  fontWeightMedium: o,
                  fontWeightBold: s,
                  ...m,
                },
                p,
                { clone: !1 }
              );
            })(h, u),
            transitions: (function (e) {
              let t = { ...rg, ...e.easing },
                r = { ...rE, ...e.duration };
              return {
                getAutoHeightDuration: rA,
                create: function () {
                  let e =
                      arguments.length > 0 && void 0 !== arguments[0]
                        ? arguments[0]
                        : ["all"],
                    n =
                      arguments.length > 1 && void 0 !== arguments[1]
                        ? arguments[1]
                        : {},
                    {
                      duration: a = r.standard,
                      easing: i = t.easeInOut,
                      delay: o = 0,
                      ...s
                    } = n;
                  return (Array.isArray(e) ? e : [e])
                    .map((e) =>
                      ""
                        .concat(e, " ")
                        .concat("string" == typeof a ? a : rT(a), " ")
                        .concat(i, " ")
                        .concat("string" == typeof o ? o : rT(o))
                    )
                    .join(",");
                },
                ...e,
                easing: t,
                duration: r,
              };
            })(c),
            zIndex: { ...rb },
          });
        return (
          (m = eF(m, d)),
          ((m = n.reduce((e, t) => eF(e, t), m)).unstable_sxConfig = {
            ...tP,
            ...(null == d ? void 0 : d.unstable_sxConfig),
          }),
          (m.unstable_sx = function (e) {
            return tM({ sx: e, theme: this });
          }),
          (m.toRuntimeSource = rD),
          m
        );
      };
      let r_ = [...Array(25)].map((e, t) => {
        if (0 === t) return "none";
        let r =
          Math.round(
            10 * (t < 1 ? 5.11916 * t ** 2 : 4.5 * Math.log(t + 1) + 2)
          ) / 1e3;
        return "linear-gradient(rgba(255 255 255 / "
          .concat(r, "), rgba(255 255 255 / ")
          .concat(r, "))");
      });
      function rS(e) {
        return {
          inputPlaceholder: "dark" === e ? 0.5 : 0.42,
          inputUnderline: "dark" === e ? 0.7 : 0.42,
          switchTrackDisabled: "dark" === e ? 0.2 : 0.12,
          switchTrack: "dark" === e ? 0.3 : 0.38,
        };
      }
      function rC(e) {
        return "dark" === e ? r_ : [];
      }
      function rk(e) {
        var t;
        return (
          !!e[0].match(
            /(cssVarPrefix|colorSchemeSelector|rootSelector|typography|mixins|breakpoints|direction|transitions)/
          ) ||
          !!e[0].match(/sxConfig$/) ||
          ("palette" === e[0] &&
            !!(null === (t = e[1]) || void 0 === t
              ? void 0
              : t.match(/(mode|contrastThreshold|tonalOffset)/)))
        );
      }
      var rN = (e) => [
          ...[...Array(25)].map((t, r) =>
            "--".concat(e ? "".concat(e, "-") : "", "overlays-").concat(r)
          ),
          "--".concat(e ? "".concat(e, "-") : "", "palette-AppBar-darkBg"),
          "--".concat(e ? "".concat(e, "-") : "", "palette-AppBar-darkColor"),
        ],
        rI = (e) => (t, r) => {
          let n = e.rootSelector || ":root",
            a = e.colorSchemeSelector,
            i = a;
          if (
            ("class" === a && (i = ".%s"),
            "data" === a && (i = "[data-%s]"),
            (null == a ? void 0 : a.startsWith("data-")) &&
              !a.includes("%s") &&
              (i = "[".concat(a, '="%s"]')),
            e.defaultColorScheme === t)
          ) {
            if ("dark" === t) {
              let a = {};
              return (rN(e.cssVarPrefix).forEach((e) => {
                (a[e] = r[e]), delete r[e];
              }),
              "media" === i)
                ? { [n]: r, "@media (prefers-color-scheme: dark)": { [n]: a } }
                : i
                ? {
                    [i.replace("%s", t)]: a,
                    ["".concat(n, ", ").concat(i.replace("%s", t))]: r,
                  }
                : { [n]: { ...r, ...a } };
            }
            if (i && "media" !== i)
              return "".concat(n, ", ").concat(i.replace("%s", String(t)));
          } else if (t) {
            if ("media" === i)
              return {
                ["@media (prefers-color-scheme: ".concat(String(t), ")")]: {
                  [n]: r,
                },
              };
            if (i) return i.replace("%s", String(t));
          }
          return n;
        };
      function rv(e, t, r) {
        !e[t] && r && (e[t] = r);
      }
      function rO(e) {
        return "string" == typeof e && e.startsWith("hsl") ? tK(e) : e;
      }
      function rR(e, t) {
        "".concat(t, "Channel") in e ||
          (e["".concat(t, "Channel")] = tW(
            rO(e[t]),
            "MUI: Can't create `palette."
              .concat(t, "Channel` because `palette.")
              .concat(
                t,
                "` is not one of these formats: #nnn, #nnnnnn, rgb(), rgba(), hsl(), hsla(), color()."
              ) +
              "\n" +
              "To suppress this warning, you need to explicitly provide the `palette.".concat(
                t,
                'Channel` as a string (in rgb format, for example "12 12 12") or undefined if you want to remove the channel token.'
              )
          ));
      }
      let rL = (e) => {
          try {
            return e();
          } catch (e) {}
        },
        rx = function () {
          let e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : "mui";
          return (function (e = "") {
            return (t, ...r) =>
              `var(--${e ? `${e}-` : ""}${t}${(function t(...r) {
                if (!r.length) return "";
                let n = r[0];
                return "string" != typeof n ||
                  n.match(
                    /(#|\(|\)|(-?(\d*\.)?\d+)(px|em|%|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc))|^(-?(\d*\.)?\d+)$|(\d+ \d+ \d+)/
                  )
                  ? `, ${n}`
                  : `, var(--${e ? `${e}-` : ""}${n}${t(...r.slice(1))})`;
              })(...r)})`;
          })(e);
        };
      function rw(e, t, r, n) {
        if (!t) return;
        t = !0 === t ? {} : t;
        let a = "dark" === n ? "dark" : "light";
        if (!r) {
          e[n] = (function (e) {
            let {
                palette: t = { mode: "light" },
                opacity: r,
                overlays: n,
                ...a
              } = e,
              i = ro(t);
            return {
              palette: i,
              opacity: { ...rS(i.mode), ...r },
              overlays: n || rC(i.mode),
              ...a,
            };
          })({
            ...t,
            palette: { mode: a, ...(null == t ? void 0 : t.palette) },
          });
          return;
        }
        let { palette: i, ...o } = ry({
          ...r,
          palette: { mode: a, ...(null == t ? void 0 : t.palette) },
        });
        return (
          (e[n] = {
            ...t,
            palette: i,
            opacity: { ...rS(a), ...(null == t ? void 0 : t.opacity) },
            overlays: (null == t ? void 0 : t.overlays) || rC(a),
          }),
          o
        );
      }
      function rP(e, t, r) {
        e.colorSchemes &&
          r &&
          (e.colorSchemes[t] = {
            ...(!0 !== r && r),
            palette: ro({ ...(!0 === r ? {} : r.palette), mode: t }),
          });
      }
      let rM = (function () {
        let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        for (
          var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), n = 1;
          n < t;
          n++
        )
          r[n - 1] = arguments[n];
        let {
            palette: a,
            cssVariables: i = !1,
            colorSchemes: o = a ? void 0 : { light: !0 },
            defaultColorScheme: s = null == a ? void 0 : a.mode,
            ...l
          } = e,
          c = s || "light",
          u = null == o ? void 0 : o[c],
          p = {
            ...o,
            ...(a
              ? { [c]: { ...("boolean" != typeof u && u), palette: a } }
              : void 0),
          };
        if (!1 === i) {
          if (!("colorSchemes" in e)) return ry(e, ...r);
          let t = a;
          "palette" in e ||
            !p[c] ||
            (!0 !== p[c]
              ? (t = p[c].palette)
              : "dark" !== c || (t = { mode: "dark" }));
          let n = ry({ ...e, palette: t }, ...r);
          return (
            (n.defaultColorScheme = c),
            (n.colorSchemes = p),
            "light" === n.palette.mode &&
              ((n.colorSchemes.light = {
                ...(!0 !== p.light && p.light),
                palette: n.palette,
              }),
              rP(n, "dark", p.dark)),
            "dark" === n.palette.mode &&
              ((n.colorSchemes.dark = {
                ...(!0 !== p.dark && p.dark),
                palette: n.palette,
              }),
              rP(n, "light", p.light)),
            n
          );
        }
        return (
          a || "light" in p || "light" !== c || (p.light = !0),
          (function () {
            let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : {};
            for (
              var t, r = arguments.length, n = Array(r > 1 ? r - 1 : 0), a = 1;
              a < r;
              a++
            )
              n[a - 1] = arguments[a];
            let {
                colorSchemes: i = { light: !0 },
                defaultColorScheme: o,
                disableCssColorScheme: s = !1,
                cssVarPrefix: l = "mui",
                shouldSkipGeneratingVar: c = rk,
                colorSchemeSelector: u = i.light && i.dark ? "media" : void 0,
                rootSelector: p = ":root",
                ...d
              } = e,
              h = Object.keys(i)[0],
              f = o || (i.light && "light" !== h ? "light" : h),
              m = rx(l),
              { [f]: g, light: E, dark: T, ...A } = i,
              b = { ...A },
              D = g;
            if (
              ((("dark" !== f || "dark" in i) &&
                ("light" !== f || "light" in i)) ||
                (D = !0),
              !D)
            )
              throw Error(ez(21, f));
            let y = rw(b, D, d, f);
            E && !b.light && rw(b, E, void 0, "light"),
              T && !b.dark && rw(b, T, void 0, "dark");
            let _ = {
              defaultColorScheme: f,
              ...y,
              cssVarPrefix: l,
              colorSchemeSelector: u,
              rootSelector: p,
              getCssVar: m,
              colorSchemes: b,
              font: {
                ...(function (e) {
                  let t = {};
                  return (
                    Object.entries(e).forEach((e) => {
                      let [r, n] = e;
                      "object" == typeof n &&
                        (t[r] = `${n.fontStyle ? `${n.fontStyle} ` : ""}${
                          n.fontVariant ? `${n.fontVariant} ` : ""
                        }${n.fontWeight ? `${n.fontWeight} ` : ""}${
                          n.fontStretch ? `${n.fontStretch} ` : ""
                        }${n.fontSize || ""}${
                          n.lineHeight ? `/${n.lineHeight} ` : ""
                        }${n.fontFamily || ""}`);
                    }),
                    t
                  );
                })(y.typography),
                ...y.font,
              },
              spacing:
                "number" == typeof (t = d.spacing)
                  ? "".concat(t, "px")
                  : "string" == typeof t ||
                    "function" == typeof t ||
                    Array.isArray(t)
                  ? t
                  : "8px",
            };
            Object.keys(_.colorSchemes).forEach((e) => {
              let t = _.colorSchemes[e].palette,
                r = (e) => {
                  let r = e.split("-"),
                    n = r[1],
                    a = r[2];
                  return m(e, t[n][a]);
                };
              if (
                ("light" === t.mode &&
                  (rv(t.common, "background", "#fff"),
                  rv(t.common, "onBackground", "#000")),
                "dark" === t.mode &&
                  (rv(t.common, "background", "#000"),
                  rv(t.common, "onBackground", "#fff")),
                (function (e, t) {
                  t.forEach((t) => {
                    e[t] || (e[t] = {});
                  });
                })(t, [
                  "Alert",
                  "AppBar",
                  "Avatar",
                  "Button",
                  "Chip",
                  "FilledInput",
                  "LinearProgress",
                  "Skeleton",
                  "Slider",
                  "SnackbarContent",
                  "SpeedDialAction",
                  "StepConnector",
                  "StepContent",
                  "Switch",
                  "TableCell",
                  "Tooltip",
                ]),
                "light" === t.mode)
              ) {
                rv(t.Alert, "errorColor", tJ(t.error.light, 0.6)),
                  rv(t.Alert, "infoColor", tJ(t.info.light, 0.6)),
                  rv(t.Alert, "successColor", tJ(t.success.light, 0.6)),
                  rv(t.Alert, "warningColor", tJ(t.warning.light, 0.6)),
                  rv(t.Alert, "errorFilledBg", r("palette-error-main")),
                  rv(t.Alert, "infoFilledBg", r("palette-info-main")),
                  rv(t.Alert, "successFilledBg", r("palette-success-main")),
                  rv(t.Alert, "warningFilledBg", r("palette-warning-main")),
                  rv(
                    t.Alert,
                    "errorFilledColor",
                    rL(() => t.getContrastText(t.error.main))
                  ),
                  rv(
                    t.Alert,
                    "infoFilledColor",
                    rL(() => t.getContrastText(t.info.main))
                  ),
                  rv(
                    t.Alert,
                    "successFilledColor",
                    rL(() => t.getContrastText(t.success.main))
                  ),
                  rv(
                    t.Alert,
                    "warningFilledColor",
                    rL(() => t.getContrastText(t.warning.main))
                  ),
                  rv(t.Alert, "errorStandardBg", t1(t.error.light, 0.9)),
                  rv(t.Alert, "infoStandardBg", t1(t.info.light, 0.9)),
                  rv(t.Alert, "successStandardBg", t1(t.success.light, 0.9)),
                  rv(t.Alert, "warningStandardBg", t1(t.warning.light, 0.9)),
                  rv(t.Alert, "errorIconColor", r("palette-error-main")),
                  rv(t.Alert, "infoIconColor", r("palette-info-main")),
                  rv(t.Alert, "successIconColor", r("palette-success-main")),
                  rv(t.Alert, "warningIconColor", r("palette-warning-main")),
                  rv(t.AppBar, "defaultBg", r("palette-grey-100")),
                  rv(t.Avatar, "defaultBg", r("palette-grey-400")),
                  rv(t.Button, "inheritContainedBg", r("palette-grey-300")),
                  rv(
                    t.Button,
                    "inheritContainedHoverBg",
                    r("palette-grey-A100")
                  ),
                  rv(t.Chip, "defaultBorder", r("palette-grey-400")),
                  rv(t.Chip, "defaultAvatarColor", r("palette-grey-700")),
                  rv(t.Chip, "defaultIconColor", r("palette-grey-700")),
                  rv(t.FilledInput, "bg", "rgba(0, 0, 0, 0.06)"),
                  rv(t.FilledInput, "hoverBg", "rgba(0, 0, 0, 0.09)"),
                  rv(t.FilledInput, "disabledBg", "rgba(0, 0, 0, 0.12)"),
                  rv(t.LinearProgress, "primaryBg", t1(t.primary.main, 0.62)),
                  rv(
                    t.LinearProgress,
                    "secondaryBg",
                    t1(t.secondary.main, 0.62)
                  ),
                  rv(t.LinearProgress, "errorBg", t1(t.error.main, 0.62)),
                  rv(t.LinearProgress, "infoBg", t1(t.info.main, 0.62)),
                  rv(t.LinearProgress, "successBg", t1(t.success.main, 0.62)),
                  rv(t.LinearProgress, "warningBg", t1(t.warning.main, 0.62)),
                  rv(
                    t.Skeleton,
                    "bg",
                    "rgba(".concat(r("palette-text-primaryChannel"), " / 0.11)")
                  ),
                  rv(t.Slider, "primaryTrack", t1(t.primary.main, 0.62)),
                  rv(t.Slider, "secondaryTrack", t1(t.secondary.main, 0.62)),
                  rv(t.Slider, "errorTrack", t1(t.error.main, 0.62)),
                  rv(t.Slider, "infoTrack", t1(t.info.main, 0.62)),
                  rv(t.Slider, "successTrack", t1(t.success.main, 0.62)),
                  rv(t.Slider, "warningTrack", t1(t.warning.main, 0.62));
                let e = t2(t.background.default, 0.8);
                rv(t.SnackbarContent, "bg", e),
                  rv(
                    t.SnackbarContent,
                    "color",
                    rL(() => t.getContrastText(e))
                  ),
                  rv(
                    t.SpeedDialAction,
                    "fabHoverBg",
                    t2(t.background.paper, 0.15)
                  ),
                  rv(t.StepConnector, "border", r("palette-grey-400")),
                  rv(t.StepContent, "border", r("palette-grey-400")),
                  rv(t.Switch, "defaultColor", r("palette-common-white")),
                  rv(t.Switch, "defaultDisabledColor", r("palette-grey-100")),
                  rv(
                    t.Switch,
                    "primaryDisabledColor",
                    t1(t.primary.main, 0.62)
                  ),
                  rv(
                    t.Switch,
                    "secondaryDisabledColor",
                    t1(t.secondary.main, 0.62)
                  ),
                  rv(t.Switch, "errorDisabledColor", t1(t.error.main, 0.62)),
                  rv(t.Switch, "infoDisabledColor", t1(t.info.main, 0.62)),
                  rv(
                    t.Switch,
                    "successDisabledColor",
                    t1(t.success.main, 0.62)
                  ),
                  rv(
                    t.Switch,
                    "warningDisabledColor",
                    t1(t.warning.main, 0.62)
                  ),
                  rv(t.TableCell, "border", t1(t$(t.divider, 1), 0.88)),
                  rv(t.Tooltip, "bg", t$(t.grey[700], 0.92));
              }
              if ("dark" === t.mode) {
                rv(t.Alert, "errorColor", t1(t.error.light, 0.6)),
                  rv(t.Alert, "infoColor", t1(t.info.light, 0.6)),
                  rv(t.Alert, "successColor", t1(t.success.light, 0.6)),
                  rv(t.Alert, "warningColor", t1(t.warning.light, 0.6)),
                  rv(t.Alert, "errorFilledBg", r("palette-error-dark")),
                  rv(t.Alert, "infoFilledBg", r("palette-info-dark")),
                  rv(t.Alert, "successFilledBg", r("palette-success-dark")),
                  rv(t.Alert, "warningFilledBg", r("palette-warning-dark")),
                  rv(
                    t.Alert,
                    "errorFilledColor",
                    rL(() => t.getContrastText(t.error.dark))
                  ),
                  rv(
                    t.Alert,
                    "infoFilledColor",
                    rL(() => t.getContrastText(t.info.dark))
                  ),
                  rv(
                    t.Alert,
                    "successFilledColor",
                    rL(() => t.getContrastText(t.success.dark))
                  ),
                  rv(
                    t.Alert,
                    "warningFilledColor",
                    rL(() => t.getContrastText(t.warning.dark))
                  ),
                  rv(t.Alert, "errorStandardBg", tJ(t.error.light, 0.9)),
                  rv(t.Alert, "infoStandardBg", tJ(t.info.light, 0.9)),
                  rv(t.Alert, "successStandardBg", tJ(t.success.light, 0.9)),
                  rv(t.Alert, "warningStandardBg", tJ(t.warning.light, 0.9)),
                  rv(t.Alert, "errorIconColor", r("palette-error-main")),
                  rv(t.Alert, "infoIconColor", r("palette-info-main")),
                  rv(t.Alert, "successIconColor", r("palette-success-main")),
                  rv(t.Alert, "warningIconColor", r("palette-warning-main")),
                  rv(t.AppBar, "defaultBg", r("palette-grey-900")),
                  rv(t.AppBar, "darkBg", r("palette-background-paper")),
                  rv(t.AppBar, "darkColor", r("palette-text-primary")),
                  rv(t.Avatar, "defaultBg", r("palette-grey-600")),
                  rv(t.Button, "inheritContainedBg", r("palette-grey-800")),
                  rv(
                    t.Button,
                    "inheritContainedHoverBg",
                    r("palette-grey-700")
                  ),
                  rv(t.Chip, "defaultBorder", r("palette-grey-700")),
                  rv(t.Chip, "defaultAvatarColor", r("palette-grey-300")),
                  rv(t.Chip, "defaultIconColor", r("palette-grey-300")),
                  rv(t.FilledInput, "bg", "rgba(255, 255, 255, 0.09)"),
                  rv(t.FilledInput, "hoverBg", "rgba(255, 255, 255, 0.13)"),
                  rv(t.FilledInput, "disabledBg", "rgba(255, 255, 255, 0.12)"),
                  rv(t.LinearProgress, "primaryBg", tJ(t.primary.main, 0.5)),
                  rv(
                    t.LinearProgress,
                    "secondaryBg",
                    tJ(t.secondary.main, 0.5)
                  ),
                  rv(t.LinearProgress, "errorBg", tJ(t.error.main, 0.5)),
                  rv(t.LinearProgress, "infoBg", tJ(t.info.main, 0.5)),
                  rv(t.LinearProgress, "successBg", tJ(t.success.main, 0.5)),
                  rv(t.LinearProgress, "warningBg", tJ(t.warning.main, 0.5)),
                  rv(
                    t.Skeleton,
                    "bg",
                    "rgba(".concat(r("palette-text-primaryChannel"), " / 0.13)")
                  ),
                  rv(t.Slider, "primaryTrack", tJ(t.primary.main, 0.5)),
                  rv(t.Slider, "secondaryTrack", tJ(t.secondary.main, 0.5)),
                  rv(t.Slider, "errorTrack", tJ(t.error.main, 0.5)),
                  rv(t.Slider, "infoTrack", tJ(t.info.main, 0.5)),
                  rv(t.Slider, "successTrack", tJ(t.success.main, 0.5)),
                  rv(t.Slider, "warningTrack", tJ(t.warning.main, 0.5));
                let e = t2(t.background.default, 0.98);
                rv(t.SnackbarContent, "bg", e),
                  rv(
                    t.SnackbarContent,
                    "color",
                    rL(() => t.getContrastText(e))
                  ),
                  rv(
                    t.SpeedDialAction,
                    "fabHoverBg",
                    t2(t.background.paper, 0.15)
                  ),
                  rv(t.StepConnector, "border", r("palette-grey-600")),
                  rv(t.StepContent, "border", r("palette-grey-600")),
                  rv(t.Switch, "defaultColor", r("palette-grey-300")),
                  rv(t.Switch, "defaultDisabledColor", r("palette-grey-600")),
                  rv(
                    t.Switch,
                    "primaryDisabledColor",
                    tJ(t.primary.main, 0.55)
                  ),
                  rv(
                    t.Switch,
                    "secondaryDisabledColor",
                    tJ(t.secondary.main, 0.55)
                  ),
                  rv(t.Switch, "errorDisabledColor", tJ(t.error.main, 0.55)),
                  rv(t.Switch, "infoDisabledColor", tJ(t.info.main, 0.55)),
                  rv(
                    t.Switch,
                    "successDisabledColor",
                    tJ(t.success.main, 0.55)
                  ),
                  rv(
                    t.Switch,
                    "warningDisabledColor",
                    tJ(t.warning.main, 0.55)
                  ),
                  rv(t.TableCell, "border", tJ(t$(t.divider, 1), 0.68)),
                  rv(t.Tooltip, "bg", t$(t.grey[700], 0.92));
              }
              rR(t.background, "default"),
                rR(t.background, "paper"),
                rR(t.common, "background"),
                rR(t.common, "onBackground"),
                rR(t, "divider"),
                Object.keys(t).forEach((e) => {
                  let r = t[e];
                  "tonalOffset" !== e &&
                    r &&
                    "object" == typeof r &&
                    (r.main && rv(t[e], "mainChannel", tW(rO(r.main))),
                    r.light && rv(t[e], "lightChannel", tW(rO(r.light))),
                    r.dark && rv(t[e], "darkChannel", tW(rO(r.dark))),
                    r.contrastText &&
                      rv(t[e], "contrastTextChannel", tW(rO(r.contrastText))),
                    "text" === e &&
                      (rR(t[e], "primary"), rR(t[e], "secondary")),
                    "action" === e &&
                      (r.active && rR(t[e], "active"),
                      r.selected && rR(t[e], "selected")));
                });
            });
            let S = {
                prefix: l,
                disableCssColorScheme: s,
                shouldSkipGeneratingVar: c,
                getSelector: rI((_ = n.reduce((e, t) => eF(e, t), _))),
              },
              {
                vars: C,
                generateThemeVars: k,
                generateStyleSheets: N,
              } = rp(_, S);
            return (
              (_.vars = C),
              Object.entries(_.colorSchemes[_.defaultColorScheme]).forEach(
                (e) => {
                  let [t, r] = e;
                  _[t] = r;
                }
              ),
              (_.generateThemeVars = k),
              (_.generateStyleSheets = N),
              (_.generateSpacing = function () {
                return tt(d.spacing, e8(this));
              }),
              (_.getColorSchemeSelector = function (e) {
                return "media" === u
                  ? `@media (prefers-color-scheme: ${e})`
                  : u
                  ? u.startsWith("data-") && !u.includes("%s")
                    ? `[${u}="${e}"] &`
                    : "class" === u
                    ? `.${e} &`
                    : "data" === u
                    ? `[data-${e}] &`
                    : `${u.replace("%s", e)} &`
                  : "&";
              }),
              (_.spacing = _.generateSpacing()),
              (_.shouldSkipGeneratingVar = c),
              (_.unstable_sxConfig = {
                ...tP,
                ...(null == d ? void 0 : d.unstable_sxConfig),
              }),
              (_.unstable_sx = function (e) {
                return tM({ sx: e, theme: this });
              }),
              (_.toRuntimeSource = rD),
              _
            );
          })(
            {
              ...l,
              colorSchemes: p,
              defaultColorScheme: c,
              ...("boolean" != typeof i && i),
            },
            ...r
          )
        );
      })();
      var rB = "$$material";
      let rF = (function (e = {}) {
          let {
            themeId: t,
            defaultTheme: r = tH,
            rootShouldForwardProp: n = tq,
            slotShouldForwardProp: a = tq,
          } = e;
          function i(e) {
            e.theme = !(function (e) {
              for (let t in e) return !1;
              return !0;
            })(e.theme)
              ? e.theme[t] || e.theme
              : r;
          }
          return (e, t = {}) => {
            var r, o;
            (r = (e) => e.filter((e) => e !== tM)),
              Array.isArray(e.__emotion_styles) &&
                (e.__emotion_styles = r(e.__emotion_styles));
            let {
                name: s,
                slot: l,
                skipVariantsResolver: c,
                skipSx: u,
                overridesResolver: p = (o = l
                  ? l.charAt(0).toLowerCase() + l.slice(1)
                  : l)
                  ? (e, t) => t[o]
                  : null,
                ...d
              } = t,
              h = void 0 !== c ? c : (l && "Root" !== l && "root" !== l) || !1,
              f = u || !1,
              m = tq;
            "Root" === l || "root" === l
              ? (m = n)
              : l
              ? (m = a)
              : "string" == typeof e && e.charCodeAt(0) > 96 && (m = void 0);
            let g = ew(e, { shouldForwardProp: m, label: void 0, ...d }),
              E = (e) => {
                if ("function" == typeof e && e.__emotion_real !== e)
                  return function (t) {
                    return tG(t, e);
                  };
                if (eB(e)) {
                  let t = tU(e);
                  return t.variants
                    ? function (e) {
                        return tG(e, t);
                      }
                    : t.style;
                }
                return e;
              },
              T = (...t) => {
                let r = [],
                  n = t.map(E),
                  a = [];
                if (
                  (r.push(i),
                  s &&
                    p &&
                    a.push(function (e) {
                      let t = e.theme,
                        r = t.components?.[s]?.styleOverrides;
                      if (!r) return null;
                      let n = {};
                      for (let t in r) n[t] = tG(e, r[t]);
                      return p(e, n);
                    }),
                  s &&
                    !h &&
                    a.push(function (e) {
                      let t = e.theme,
                        r = t?.components?.[s]?.variants;
                      return r ? tY(e, r) : null;
                    }),
                  f || a.push(tM),
                  Array.isArray(n[0]))
                ) {
                  let e;
                  let t = n.shift(),
                    i = Array(r.length).fill(""),
                    o = Array(a.length).fill("");
                  ((e = [...i, ...t, ...o]).raw = [...i, ...t.raw, ...o]),
                    r.unshift(e);
                }
                let o = g(...r, ...n, ...a);
                return e.muiName && (o.muiName = e.muiName), o;
              };
            return g.withConfig && (T.withConfig = g.withConfig), T;
          };
        })({
          themeId: rB,
          defaultTheme: rM,
          rootShouldForwardProp: (e) =>
            "ownerState" !== e &&
            "theme" !== e &&
            "sx" !== e &&
            "as" !== e &&
            "classes" !== e,
        }),
        rU = { theme: void 0 };
      function rH(e, t) {
        let r = { ...t };
        for (let n in e)
          if (Object.prototype.hasOwnProperty.call(e, n)) {
            if ("components" === n || "slots" === n)
              r[n] = { ...e[n], ...r[n] };
            else if ("componentsProps" === n || "slotProps" === n) {
              let a = e[n],
                i = t[n];
              if (i) {
                if (a)
                  for (let e in ((r[n] = { ...i }), a))
                    Object.prototype.hasOwnProperty.call(a, e) &&
                      (r[n][e] = rH(a[e], i[e]));
                else r[n] = i;
              } else r[n] = a || {};
            } else void 0 === r[n] && (r[n] = e[n]);
          }
        return r;
      }
      let rq = l.createContext(void 0);
      function rG(e) {
        return (function ({ props: e, name: t }) {
          return (function (e) {
            let { theme: t, name: r, props: n } = e;
            if (!t || !t.components || !t.components[r]) return n;
            let a = t.components[r];
            return a.defaultProps
              ? rH(a.defaultProps, n)
              : a.styleOverrides || a.variants
              ? n
              : rH(a, n);
          })({ props: e, name: t, theme: { components: l.useContext(rq) } });
        })(e);
      }
      var rY = function (e, t = []) {
          if (void 0 === e) return {};
          let r = {};
          return (
            Object.keys(e)
              .filter(
                (r) =>
                  r.match(/^on[A-Z]/) &&
                  "function" == typeof e[r] &&
                  !t.includes(r)
              )
              .forEach((t) => {
                r[t] = e[t];
              }),
            r
          );
        },
        rV = function (e) {
          if (void 0 === e) return {};
          let t = {};
          return (
            Object.keys(e)
              .filter(
                (t) => !(t.match(/^on[A-Z]/) && "function" == typeof e[t])
              )
              .forEach((r) => {
                t[r] = e[r];
              }),
            t
          );
        },
        rz = function (e) {
          let {
            getSlotProps: t,
            additionalProps: r,
            externalSlotProps: n,
            externalForwardedProps: a,
            className: i,
          } = e;
          if (!t) {
            let e = (0, u.Z)(r?.className, i, a?.className, n?.className),
              t = { ...r?.style, ...a?.style, ...n?.style },
              o = { ...r, ...a, ...n };
            return (
              e.length > 0 && (o.className = e),
              Object.keys(t).length > 0 && (o.style = t),
              { props: o, internalRef: void 0 }
            );
          }
          let o = rY({ ...a, ...n }),
            s = rV(n),
            l = rV(a),
            c = t(o),
            p = (0, u.Z)(
              c?.className,
              r?.className,
              i,
              a?.className,
              n?.className
            ),
            d = { ...c?.style, ...r?.style, ...a?.style, ...n?.style },
            h = { ...c, ...r, ...l, ...s };
          return (
            p.length > 0 && (h.className = p),
            Object.keys(d).length > 0 && (h.style = d),
            { props: h, internalRef: c.ref }
          );
        };
      function rj(e, t) {
        var r, n;
        let {
            className: a,
            elementType: i,
            ownerState: o,
            externalForwardedProps: s,
            internalForwardedProps: l,
            shouldForwardComponentProp: c = !1,
            ...u
          } = t,
          {
            component: p,
            slots: d = { [e]: void 0 },
            slotProps: f = { [e]: void 0 },
            ...m
          } = s,
          g = d[e] || i,
          E = "function" == typeof (r = f[e]) ? r(o, void 0) : r,
          {
            props: { component: T, ...A },
            internalRef: b,
          } = rz({
            className: a,
            ...u,
            externalForwardedProps: "root" === e ? m : void 0,
            externalSlotProps: E,
          }),
          D = h(b, null == E ? void 0 : E.ref, t.ref),
          y = "root" === e ? T || p : T,
          _ =
            ((n = {
              ...("root" === e && !p && !d[e] && l),
              ...("root" !== e && !d[e] && l),
              ...A,
              ...(y && !c && { as: y }),
              ...(y && c && { component: y }),
              ref: D,
            }),
            void 0 === g || "string" == typeof g
              ? n
              : { ...n, ownerState: { ...n.ownerState, ...o } });
        return [g, _];
      }
      var rW = r(3366),
        rQ = r(5068),
        rK = { disabled: !1 },
        rX = l.createContext(null),
        r$ = "unmounted",
        rZ = "exited",
        rJ = "entering",
        r0 = "entered",
        r1 = "exiting",
        r2 = (function (e) {
          function t(t, r) {
            n = e.call(this, t, r) || this;
            var n,
              a,
              i = r && !r.isMounting ? t.enter : t.appear;
            return (
              (n.appearStatus = null),
              t.in
                ? i
                  ? ((a = rZ), (n.appearStatus = rJ))
                  : (a = r0)
                : (a = t.unmountOnExit || t.mountOnEnter ? r$ : rZ),
              (n.state = { status: a }),
              (n.nextCallback = null),
              n
            );
          }
          (0, rQ.Z)(t, e),
            (t.getDerivedStateFromProps = function (e, t) {
              return e.in && t.status === r$ ? { status: rZ } : null;
            });
          var r = t.prototype;
          return (
            (r.componentDidMount = function () {
              this.updateStatus(!0, this.appearStatus);
            }),
            (r.componentDidUpdate = function (e) {
              var t = null;
              if (e !== this.props) {
                var r = this.state.status;
                this.props.in
                  ? r !== rJ && r !== r0 && (t = rJ)
                  : (r === rJ || r === r0) && (t = r1);
              }
              this.updateStatus(!1, t);
            }),
            (r.componentWillUnmount = function () {
              this.cancelNextCallback();
            }),
            (r.getTimeouts = function () {
              var e,
                t,
                r,
                n = this.props.timeout;
              return (
                (e = t = r = n),
                null != n &&
                  "number" != typeof n &&
                  ((e = n.exit),
                  (t = n.enter),
                  (r = void 0 !== n.appear ? n.appear : t)),
                { exit: e, enter: t, appear: r }
              );
            }),
            (r.updateStatus = function (e, t) {
              if ((void 0 === e && (e = !1), null !== t)) {
                if ((this.cancelNextCallback(), t === rJ)) {
                  if (this.props.unmountOnExit || this.props.mountOnEnter) {
                    var r = this.props.nodeRef
                      ? this.props.nodeRef.current
                      : b.findDOMNode(this);
                    r && r.scrollTop;
                  }
                  this.performEnter(e);
                } else this.performExit();
              } else
                this.props.unmountOnExit &&
                  this.state.status === rZ &&
                  this.setState({ status: r$ });
            }),
            (r.performEnter = function (e) {
              var t = this,
                r = this.props.enter,
                n = this.context ? this.context.isMounting : e,
                a = this.props.nodeRef ? [n] : [b.findDOMNode(this), n],
                i = a[0],
                o = a[1],
                s = this.getTimeouts(),
                l = n ? s.appear : s.enter;
              if ((!e && !r) || rK.disabled) {
                this.safeSetState({ status: r0 }, function () {
                  t.props.onEntered(i);
                });
                return;
              }
              this.props.onEnter(i, o),
                this.safeSetState({ status: rJ }, function () {
                  t.props.onEntering(i, o),
                    t.onTransitionEnd(l, function () {
                      t.safeSetState({ status: r0 }, function () {
                        t.props.onEntered(i, o);
                      });
                    });
                });
            }),
            (r.performExit = function () {
              var e = this,
                t = this.props.exit,
                r = this.getTimeouts(),
                n = this.props.nodeRef ? void 0 : b.findDOMNode(this);
              if (!t || rK.disabled) {
                this.safeSetState({ status: rZ }, function () {
                  e.props.onExited(n);
                });
                return;
              }
              this.props.onExit(n),
                this.safeSetState({ status: r1 }, function () {
                  e.props.onExiting(n),
                    e.onTransitionEnd(r.exit, function () {
                      e.safeSetState({ status: rZ }, function () {
                        e.props.onExited(n);
                      });
                    });
                });
            }),
            (r.cancelNextCallback = function () {
              null !== this.nextCallback &&
                (this.nextCallback.cancel(), (this.nextCallback = null));
            }),
            (r.safeSetState = function (e, t) {
              (t = this.setNextCallback(t)), this.setState(e, t);
            }),
            (r.setNextCallback = function (e) {
              var t = this,
                r = !0;
              return (
                (this.nextCallback = function (n) {
                  r && ((r = !1), (t.nextCallback = null), e(n));
                }),
                (this.nextCallback.cancel = function () {
                  r = !1;
                }),
                this.nextCallback
              );
            }),
            (r.onTransitionEnd = function (e, t) {
              this.setNextCallback(t);
              var r = this.props.nodeRef
                  ? this.props.nodeRef.current
                  : b.findDOMNode(this),
                n = null == e && !this.props.addEndListener;
              if (!r || n) {
                setTimeout(this.nextCallback, 0);
                return;
              }
              if (this.props.addEndListener) {
                var a = this.props.nodeRef
                    ? [this.nextCallback]
                    : [r, this.nextCallback],
                  i = a[0],
                  o = a[1];
                this.props.addEndListener(i, o);
              }
              null != e && setTimeout(this.nextCallback, e);
            }),
            (r.render = function () {
              var e = this.state.status;
              if (e === r$) return null;
              var t = this.props,
                r = t.children,
                n =
                  (t.in,
                  t.mountOnEnter,
                  t.unmountOnExit,
                  t.appear,
                  t.enter,
                  t.exit,
                  t.timeout,
                  t.addEndListener,
                  t.onEnter,
                  t.onEntering,
                  t.onEntered,
                  t.onExit,
                  t.onExiting,
                  t.onExited,
                  t.nodeRef,
                  (0, rW.Z)(t, [
                    "children",
                    "in",
                    "mountOnEnter",
                    "unmountOnExit",
                    "appear",
                    "enter",
                    "exit",
                    "timeout",
                    "addEndListener",
                    "onEnter",
                    "onEntering",
                    "onEntered",
                    "onExit",
                    "onExiting",
                    "onExited",
                    "nodeRef",
                  ]));
              return l.createElement(
                rX.Provider,
                { value: null },
                "function" == typeof r
                  ? r(e, n)
                  : l.cloneElement(l.Children.only(r), n)
              );
            }),
            t
          );
        })(l.Component);
      function r5() {}
      (r2.contextType = rX),
        (r2.propTypes = {}),
        (r2.defaultProps = {
          in: !1,
          mountOnEnter: !1,
          unmountOnExit: !1,
          appear: !1,
          enter: !0,
          exit: !0,
          onEnter: r5,
          onEntering: r5,
          onEntered: r5,
          onExit: r5,
          onExiting: r5,
          onExited: r5,
        }),
        (r2.UNMOUNTED = r$),
        (r2.EXITED = rZ),
        (r2.ENTERING = rJ),
        (r2.ENTERED = r0),
        (r2.EXITING = r1);
      var r3 = function (e = null) {
        let t = l.useContext(eC);
        return t && 0 !== Object.keys(t).length ? t : e;
      };
      let r8 = tF(),
        r4 = (e) => e.scrollTop;
      function r6(e, t) {
        var r, n;
        let { timeout: a, easing: i, style: o = {} } = e;
        return {
          duration:
            null !== (r = o.transitionDuration) && void 0 !== r
              ? r
              : "number" == typeof a
              ? a
              : a[t.mode] || 0,
          easing:
            null !== (n = o.transitionTimingFunction) && void 0 !== n
              ? n
              : "object" == typeof i
              ? i[t.mode]
              : i,
          delay: o.transitionDelay,
        };
      }
      let r9 = { entering: { opacity: 1 }, entered: { opacity: 1 } },
        r7 = l.forwardRef(function (e, t) {
          let r = (function () {
              let e = (function (e = r8) {
                return r3(e);
              })(rM);
              return e[rB] || e;
            })(),
            n = {
              enter: r.transitions.duration.enteringScreen,
              exit: r.transitions.duration.leavingScreen,
            },
            {
              addEndListener: a,
              appear: i = !0,
              children: o,
              easing: s,
              in: c,
              onEnter: u,
              onEntered: p,
              onEntering: d,
              onExit: m,
              onExited: E,
              onExiting: T,
              style: A,
              timeout: b = n,
              TransitionComponent: D = r2,
              ...y
            } = e,
            _ = l.useRef(null),
            S = h(_, f(o), t),
            C = (e) => (t) => {
              if (e) {
                let r = _.current;
                void 0 === t ? e(r) : e(r, t);
              }
            },
            k = C(d),
            N = C((e, t) => {
              r4(e);
              let n = r6(
                { style: A, timeout: b, easing: s },
                { mode: "enter" }
              );
              (e.style.webkitTransition = r.transitions.create("opacity", n)),
                (e.style.transition = r.transitions.create("opacity", n)),
                u && u(e, t);
            }),
            I = C(p),
            v = C(T),
            O = C((e) => {
              let t = r6({ style: A, timeout: b, easing: s }, { mode: "exit" });
              (e.style.webkitTransition = r.transitions.create("opacity", t)),
                (e.style.transition = r.transitions.create("opacity", t)),
                m && m(e);
            }),
            R = C(E);
          return (0, g.jsx)(D, {
            appear: i,
            in: c,
            nodeRef: _,
            onEnter: N,
            onEntered: I,
            onEntering: k,
            onExit: O,
            onExited: R,
            onExiting: v,
            addEndListener: (e) => {
              a && a(_.current, e);
            },
            timeout: b,
            ...y,
            children: (e, t) => {
              let { ownerState: r, ...n } = t;
              return l.cloneElement(o, {
                style: {
                  opacity: 0,
                  visibility: "exited" !== e || c ? void 0 : "hidden",
                  ...r9[e],
                  ...A,
                  ...o.props.style,
                },
                ref: S,
                ...n,
              });
            },
          });
        }),
        ne = (e) => e,
        nt =
          ((n = ne),
          {
            configure(e) {
              n = e;
            },
            generate: (e) => n(e),
            reset() {
              n = ne;
            },
          }),
        nr = {
          active: "active",
          checked: "checked",
          completed: "completed",
          disabled: "disabled",
          error: "error",
          expanded: "expanded",
          focused: "focused",
          focusVisible: "focusVisible",
          open: "open",
          readOnly: "readOnly",
          required: "required",
          selected: "selected",
        };
      function nn(e, t, r = "Mui") {
        let n = nr[t];
        return n ? `${r}-${n}` : `${nt.generate(e)}-${t}`;
      }
      function na(e, t, r = "Mui") {
        let n = {};
        return (
          t.forEach((t) => {
            n[t] = nn(e, t, r);
          }),
          n
        );
      }
      function ni(e) {
        return nn("MuiBackdrop", e);
      }
      na("MuiBackdrop", ["root", "invisible"]);
      let no = (e) => {
          let { classes: t, invisible: r } = e;
          return p({ root: ["root", r && "invisible"] }, ni, t);
        },
        ns = rF("div", {
          name: "MuiBackdrop",
          slot: "Root",
          overridesResolver: (e, t) => {
            let { ownerState: r } = e;
            return [t.root, r.invisible && t.invisible];
          },
        })({
          position: "fixed",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          right: 0,
          bottom: 0,
          top: 0,
          left: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          WebkitTapHighlightColor: "transparent",
          variants: [
            {
              props: { invisible: !0 },
              style: { backgroundColor: "transparent" },
            },
          ],
        }),
        nl = l.forwardRef(function (e, t) {
          let r = rG({ props: e, name: "MuiBackdrop" }),
            {
              children: n,
              className: a,
              component: i = "div",
              invisible: o = !1,
              open: s,
              components: l = {},
              componentsProps: c = {},
              slotProps: p = {},
              slots: d = {},
              TransitionComponent: h,
              transitionDuration: f,
              ...m
            } = r,
            E = { ...r, component: i, invisible: o },
            T = no(E),
            A = {
              slots: { transition: h, root: l.Root, ...d },
              slotProps: { ...c, ...p },
            },
            [b, D] = rj("root", {
              elementType: ns,
              externalForwardedProps: A,
              className: (0, u.Z)(T.root, a),
              ownerState: E,
            }),
            [y, _] = rj("transition", {
              elementType: r7,
              externalForwardedProps: A,
              ownerState: E,
            });
          return (0,
          g.jsx)(y, { in: s, timeout: f, ...m, ..._, children: (0, g.jsx)(b, { "aria-hidden": !0, ...D, classes: T, ref: t, children: n }) });
        });
      var nc = function (e) {
        let t = l.useRef(e);
        return (
          D(() => {
            t.current = e;
          }),
          l.useRef((...e) => (0, t.current)(...e)).current
        );
      };
      function nu(...e) {
        return e.reduce(
          (e, t) =>
            null == t
              ? e
              : function (...r) {
                  e.apply(this, r), t.apply(this, r);
                },
          () => {}
        );
      }
      function np(e) {
        return m(e).defaultView || window;
      }
      function nd(e, t) {
        t
          ? e.setAttribute("aria-hidden", "true")
          : e.removeAttribute("aria-hidden");
      }
      function nh(e) {
        return parseInt(np(e).getComputedStyle(e).paddingRight, 10) || 0;
      }
      function nf(e, t, r, n, a) {
        let i = [t, r, ...n];
        [].forEach.call(e.children, (e) => {
          let t = !i.includes(e),
            r = !(function (e) {
              let t = [
                  "TEMPLATE",
                  "SCRIPT",
                  "STYLE",
                  "LINK",
                  "MAP",
                  "META",
                  "NOSCRIPT",
                  "PICTURE",
                  "COL",
                  "COLGROUP",
                  "PARAM",
                  "SLOT",
                  "SOURCE",
                  "TRACK",
                ].includes(e.tagName),
                r =
                  "INPUT" === e.tagName && "hidden" === e.getAttribute("type");
              return t || r;
            })(e);
          t && r && nd(e, a);
        });
      }
      function nm(e, t) {
        let r = -1;
        return e.some((e, n) => !!t(e) && ((r = n), !0)), r;
      }
      class ng {
        add(e, t) {
          let r = this.modals.indexOf(e);
          if (-1 !== r) return r;
          (r = this.modals.length),
            this.modals.push(e),
            e.modalRef && nd(e.modalRef, !1);
          let n = (function (e) {
            let t = [];
            return (
              [].forEach.call(e.children, (e) => {
                "true" === e.getAttribute("aria-hidden") && t.push(e);
              }),
              t
            );
          })(t);
          nf(t, e.mount, e.modalRef, n, !0);
          let a = nm(this.containers, (e) => e.container === t);
          return (
            -1 !== a
              ? this.containers[a].modals.push(e)
              : this.containers.push({
                  modals: [e],
                  container: t,
                  restore: null,
                  hiddenSiblings: n,
                }),
            r
          );
        }
        mount(e, t) {
          let r = nm(this.containers, (t) => t.modals.includes(e)),
            n = this.containers[r];
          n.restore ||
            (n.restore = (function (e, t) {
              let r = [],
                n = e.container;
              if (!t.disableScrollLock) {
                let e;
                if (
                  (function (e) {
                    let t = m(e);
                    return t.body === e
                      ? np(e).innerWidth > t.documentElement.clientWidth
                      : e.scrollHeight > e.clientHeight;
                  })(n)
                ) {
                  let e = (function (e = window) {
                    let t = e.document.documentElement.clientWidth;
                    return e.innerWidth - t;
                  })(np(n));
                  r.push({
                    value: n.style.paddingRight,
                    property: "padding-right",
                    el: n,
                  }),
                    (n.style.paddingRight = "".concat(nh(n) + e, "px"));
                  let t = m(n).querySelectorAll(".mui-fixed");
                  [].forEach.call(t, (t) => {
                    r.push({
                      value: t.style.paddingRight,
                      property: "padding-right",
                      el: t,
                    }),
                      (t.style.paddingRight = "".concat(nh(t) + e, "px"));
                  });
                }
                if (n.parentNode instanceof DocumentFragment) e = m(n).body;
                else {
                  let t = n.parentElement,
                    r = np(n);
                  e =
                    (null == t ? void 0 : t.nodeName) === "HTML" &&
                    "scroll" === r.getComputedStyle(t).overflowY
                      ? t
                      : n;
                }
                r.push(
                  { value: e.style.overflow, property: "overflow", el: e },
                  { value: e.style.overflowX, property: "overflow-x", el: e },
                  { value: e.style.overflowY, property: "overflow-y", el: e }
                ),
                  (e.style.overflow = "hidden");
              }
              return () => {
                r.forEach((e) => {
                  let { value: t, el: r, property: n } = e;
                  t ? r.style.setProperty(n, t) : r.style.removeProperty(n);
                });
              };
            })(n, t));
        }
        remove(e) {
          let t =
              !(arguments.length > 1) ||
              void 0 === arguments[1] ||
              arguments[1],
            r = this.modals.indexOf(e);
          if (-1 === r) return r;
          let n = nm(this.containers, (t) => t.modals.includes(e)),
            a = this.containers[n];
          if (
            (a.modals.splice(a.modals.indexOf(e), 1),
            this.modals.splice(r, 1),
            0 === a.modals.length)
          )
            a.restore && a.restore(),
              e.modalRef && nd(e.modalRef, t),
              nf(a.container, e.mount, e.modalRef, a.hiddenSiblings, !1),
              this.containers.splice(n, 1);
          else {
            let e = a.modals[a.modals.length - 1];
            e.modalRef && nd(e.modalRef, !1);
          }
          return r;
        }
        isTopModal(e) {
          return (
            this.modals.length > 0 && this.modals[this.modals.length - 1] === e
          );
        }
        constructor() {
          (this.modals = []), (this.containers = []);
        }
      }
      let nE = () => {},
        nT = new ng();
      var nA = function (e) {
        let {
            container: t,
            disableEscapeKeyDown: r = !1,
            disableScrollLock: n = !1,
            closeAfterTransition: a = !1,
            onTransitionEnter: i,
            onTransitionExited: o,
            children: s,
            onClose: c,
            open: u,
            rootRef: p,
          } = e,
          d = l.useRef({}),
          f = l.useRef(null),
          g = l.useRef(null),
          E = h(g, p),
          [T, A] = l.useState(!u),
          b = !!s && s.props.hasOwnProperty("in"),
          D = !0;
        ("false" === e["aria-hidden"] || !1 === e["aria-hidden"]) && (D = !1);
        let y = () => m(f.current),
          _ = () => (
            (d.current.modalRef = g.current),
            (d.current.mount = f.current),
            d.current
          ),
          S = () => {
            nT.mount(_(), { disableScrollLock: n }),
              g.current && (g.current.scrollTop = 0);
          },
          C = nc(() => {
            let e = ("function" == typeof t ? t() : t) || y().body;
            nT.add(_(), e), g.current && S();
          }),
          k = () => nT.isTopModal(_()),
          N = nc((e) => {
            (f.current = e),
              e && (u && k() ? S() : g.current && nd(g.current, D));
          }),
          I = l.useCallback(() => {
            nT.remove(_(), D);
          }, [D]);
        l.useEffect(
          () => () => {
            I();
          },
          [I]
        ),
          l.useEffect(() => {
            u ? C() : (b && a) || I();
          }, [u, I, b, a, C]);
        let v = (e) => (t) => {
            var n;
            null === (n = e.onKeyDown) || void 0 === n || n.call(e, t),
              "Escape" === t.key &&
                229 !== t.which &&
                k() &&
                !r &&
                (t.stopPropagation(), c && c(t, "escapeKeyDown"));
          },
          O = (e) => (t) => {
            var r;
            null === (r = e.onClick) || void 0 === r || r.call(e, t),
              t.target === t.currentTarget && c && c(t, "backdropClick");
          };
        return {
          getRootProps: function () {
            let t =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : {},
              r = rY(e);
            delete r.onTransitionEnter, delete r.onTransitionExited;
            let n = { ...r, ...t };
            return { role: "presentation", ...n, onKeyDown: v(n), ref: E };
          },
          getBackdropProps: function () {
            let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : {};
            return { "aria-hidden": !0, ...e, onClick: O(e), open: u };
          },
          getTransitionProps: () => {
            var e, t;
            return {
              onEnter: nu(
                () => {
                  A(!1), i && i();
                },
                null !== (e = null == s ? void 0 : s.props.onEnter) &&
                  void 0 !== e
                  ? e
                  : nE
              ),
              onExited: nu(
                () => {
                  A(!0), o && o(), a && I();
                },
                null !== (t = null == s ? void 0 : s.props.onExited) &&
                  void 0 !== t
                  ? t
                  : nE
              ),
            };
          },
          rootRef: E,
          portalRef: N,
          isTopModal: k,
          exited: T,
          hasTransition: b,
        };
      };
      function nb(e) {
        return nn("MuiModal", e);
      }
      na("MuiModal", ["root", "hidden", "backdrop"]);
      let nD = (e) => {
          let { open: t, exited: r, classes: n } = e;
          return p(
            { root: ["root", !t && r && "hidden"], backdrop: ["backdrop"] },
            nb,
            n
          );
        },
        ny = rF("div", {
          name: "MuiModal",
          slot: "Root",
          overridesResolver: (e, t) => {
            let { ownerState: r } = e;
            return [t.root, !r.open && r.exited && t.hidden];
          },
        })(
          ((o = (e) => {
            let { theme: t } = e;
            return {
              position: "fixed",
              zIndex: (t.vars || t).zIndex.modal,
              right: 0,
              bottom: 0,
              top: 0,
              left: 0,
              variants: [
                {
                  props: (e) => {
                    let { ownerState: t } = e;
                    return !t.open && t.exited;
                  },
                  style: { visibility: "hidden" },
                },
              ],
            };
          }),
          function (e) {
            let t = a;
            return (
              (void 0 === t || e.theme !== i) &&
                ((rU.theme = e.theme), (a = t = tU(o(rU))), (i = e.theme)),
              t
            );
          })
        ),
        n_ = rF(nl, {
          name: "MuiModal",
          slot: "Backdrop",
          overridesResolver: (e, t) => t.backdrop,
        })({ zIndex: -1 });
      var nS = l.forwardRef(function (e, t) {
        let r = rG({ name: "MuiModal", props: e }),
          {
            BackdropComponent: n = n_,
            BackdropProps: a,
            classes: i,
            className: o,
            closeAfterTransition: s = !1,
            children: c,
            container: p,
            component: d,
            components: f = {},
            componentsProps: m = {},
            disableAutoFocus: E = !1,
            disableEnforceFocus: T = !1,
            disableEscapeKeyDown: b = !1,
            disablePortal: D = !1,
            disableRestoreFocus: _ = !1,
            disableScrollLock: S = !1,
            hideBackdrop: C = !1,
            keepMounted: k = !1,
            onBackdropClick: N,
            onClose: I,
            onTransitionEnter: v,
            onTransitionExited: O,
            open: R,
            slotProps: L = {},
            slots: x = {},
            theme: w,
            ...P
          } = r,
          M = {
            ...r,
            closeAfterTransition: s,
            disableAutoFocus: E,
            disableEnforceFocus: T,
            disableEscapeKeyDown: b,
            disablePortal: D,
            disableRestoreFocus: _,
            disableScrollLock: S,
            hideBackdrop: C,
            keepMounted: k,
          },
          {
            getRootProps: B,
            getBackdropProps: F,
            getTransitionProps: U,
            portalRef: H,
            isTopModal: q,
            exited: G,
            hasTransition: Y,
          } = nA({ ...M, rootRef: t }),
          V = { ...M, exited: G },
          z = nD(V),
          j = {};
        if ((void 0 === c.props.tabIndex && (j.tabIndex = "-1"), Y)) {
          let { onEnter: e, onExited: t } = U();
          (j.onEnter = e), (j.onExited = t);
        }
        let W = {
            ...P,
            slots: { root: f.Root, backdrop: f.Backdrop, ...x },
            slotProps: { ...m, ...L },
          },
          [Q, K] = rj("root", {
            elementType: ny,
            externalForwardedProps: W,
            getSlotProps: B,
            additionalProps: { ref: t, as: d },
            ownerState: V,
            className: (0, u.Z)(
              o,
              null == z ? void 0 : z.root,
              !V.open && V.exited && (null == z ? void 0 : z.hidden)
            ),
          }),
          [X, $] = rj("backdrop", {
            elementType: n,
            externalForwardedProps: W,
            additionalProps: a,
            getSlotProps: (e) =>
              F({
                ...e,
                onClick: (t) => {
                  N && N(t), (null == e ? void 0 : e.onClick) && e.onClick(t);
                },
              }),
            className: (0, u.Z)(
              null == a ? void 0 : a.className,
              null == z ? void 0 : z.backdrop
            ),
            ownerState: V,
          }),
          Z = h(null == a ? void 0 : a.ref, $.ref);
        return k || R || (Y && !G)
          ? (0, g.jsx)(y, {
              ref: H,
              container: p,
              disablePortal: D,
              children: (0, g.jsxs)(Q, {
                ...K,
                children: [
                  !C && n ? (0, g.jsx)(X, { ...$, ref: Z }) : null,
                  (0, g.jsx)(A, {
                    disableEnforceFocus: T,
                    disableAutoFocus: E,
                    disableRestoreFocus: _,
                    isEnabled: q,
                    open: R,
                    children: l.cloneElement(c, j),
                  }),
                ],
              }),
            })
          : null;
      });
    },
    6702: function () {},
    4300: function (e, t, r) {
      "use strict";
      function n(e) {
        return (n =
          "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
            ? function (e) {
                return typeof e;
              }
            : function (e) {
                return e &&
                  "function" == typeof Symbol &&
                  e.constructor === Symbol &&
                  e !== Symbol.prototype
                  ? "symbol"
                  : typeof e;
              })(e);
      }
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.CopyToClipboard = void 0);
      var a = s(r(7294)),
        i = s(r(640)),
        o = ["text", "onCopy", "options", "children"];
      function s(e) {
        return e && e.__esModule ? e : { default: e };
      }
      function l(e, t) {
        var r = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var n = Object.getOwnPropertySymbols(e);
          t &&
            (n = n.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            r.push.apply(r, n);
        }
        return r;
      }
      function c(e) {
        for (var t = 1; t < arguments.length; t++) {
          var r = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? l(Object(r), !0).forEach(function (t) {
                h(e, t, r[t]);
              })
            : Object.getOwnPropertyDescriptors
            ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
            : l(Object(r)).forEach(function (t) {
                Object.defineProperty(
                  e,
                  t,
                  Object.getOwnPropertyDescriptor(r, t)
                );
              });
        }
        return e;
      }
      function u(e, t) {
        return (u =
          Object.setPrototypeOf ||
          function (e, t) {
            return (e.__proto__ = t), e;
          })(e, t);
      }
      function p(e) {
        if (void 0 === e)
          throw ReferenceError(
            "this hasn't been initialised - super() hasn't been called"
          );
        return e;
      }
      function d(e) {
        return (d = Object.setPrototypeOf
          ? Object.getPrototypeOf
          : function (e) {
              return e.__proto__ || Object.getPrototypeOf(e);
            })(e);
      }
      function h(e, t, r) {
        return (
          t in e
            ? Object.defineProperty(e, t, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (e[t] = r),
          e
        );
      }
      var f = (function (e) {
        !(function (e, t) {
          if ("function" != typeof t && null !== t)
            throw TypeError(
              "Super expression must either be null or a function"
            );
          (e.prototype = Object.create(t && t.prototype, {
            constructor: { value: e, writable: !0, configurable: !0 },
          })),
            Object.defineProperty(e, "prototype", { writable: !1 }),
            t && u(e, t);
        })(l, e);
        var t,
          r,
          s =
            ((t = (function () {
              if (
                "undefined" == typeof Reflect ||
                !Reflect.construct ||
                Reflect.construct.sham
              )
                return !1;
              if ("function" == typeof Proxy) return !0;
              try {
                return (
                  Boolean.prototype.valueOf.call(
                    Reflect.construct(Boolean, [], function () {})
                  ),
                  !0
                );
              } catch (e) {
                return !1;
              }
            })()),
            function () {
              var e,
                r = d(l);
              return (
                (e = t
                  ? Reflect.construct(r, arguments, d(this).constructor)
                  : r.apply(this, arguments)),
                (function (e, t) {
                  if (t && ("object" === n(t) || "function" == typeof t))
                    return t;
                  if (void 0 !== t)
                    throw TypeError(
                      "Derived constructors may only return object or undefined"
                    );
                  return p(e);
                })(this, e)
              );
            });
        function l() {
          var e;
          !(function (e, t) {
            if (!(e instanceof t))
              throw TypeError("Cannot call a class as a function");
          })(this, l);
          for (var t = arguments.length, r = Array(t), n = 0; n < t; n++)
            r[n] = arguments[n];
          return (
            h(
              p((e = s.call.apply(s, [this].concat(r)))),
              "onClick",
              function (t) {
                var r = e.props,
                  n = r.text,
                  o = r.onCopy,
                  s = r.children,
                  l = r.options,
                  c = a.default.Children.only(s),
                  u = (0, i.default)(n, l);
                o && o(n, u),
                  c &&
                    c.props &&
                    "function" == typeof c.props.onClick &&
                    c.props.onClick(t);
              }
            ),
            e
          );
        }
        return (
          (r = [
            {
              key: "render",
              value: function () {
                var e = this.props,
                  t = (e.text, e.onCopy, e.options, e.children),
                  r = (function (e, t) {
                    if (null == e) return {};
                    var r,
                      n,
                      a = (function (e, t) {
                        if (null == e) return {};
                        var r,
                          n,
                          a = {},
                          i = Object.keys(e);
                        for (n = 0; n < i.length; n++)
                          (r = i[n]), t.indexOf(r) >= 0 || (a[r] = e[r]);
                        return a;
                      })(e, t);
                    if (Object.getOwnPropertySymbols) {
                      var i = Object.getOwnPropertySymbols(e);
                      for (n = 0; n < i.length; n++)
                        (r = i[n]),
                          !(t.indexOf(r) >= 0) &&
                            Object.prototype.propertyIsEnumerable.call(e, r) &&
                            (a[r] = e[r]);
                    }
                    return a;
                  })(e, o),
                  n = a.default.Children.only(t);
                return a.default.cloneElement(
                  n,
                  c(c({}, r), {}, { onClick: this.onClick })
                );
              },
            },
          ]),
          (function (e, t) {
            for (var r = 0; r < t.length; r++) {
              var n = t[r];
              (n.enumerable = n.enumerable || !1),
                (n.configurable = !0),
                "value" in n && (n.writable = !0),
                Object.defineProperty(e, n.key, n);
            }
          })(l.prototype, r),
          Object.defineProperty(l, "prototype", { writable: !1 }),
          l
        );
      })(a.default.PureComponent);
      (t.CopyToClipboard = f),
        h(f, "defaultProps", { onCopy: void 0, options: void 0 });
    },
    4855: function (e, t, r) {
      "use strict";
      var n = r(4300).CopyToClipboard;
      (n.CopyToClipboard = n), (e.exports = n);
    },
    6025: function (e, t, r) {
      "use strict";
      r.d(t, {
        Z: function () {
          return h;
        },
      });
      var n = r(7294);
      function a() {
        return (a =
          Object.assign ||
          function (e) {
            for (var t = 1; t < arguments.length; t++) {
              var r = arguments[t];
              for (var n in r)
                Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
            }
            return e;
          }).apply(this, arguments);
      }
      var i = function (e) {
        var t = e.src,
          r = e.sources,
          i = e.width,
          o = e.height,
          s = e.hasSpacer,
          l = e.imgAttributes,
          c = e.isZoomed,
          u = e.fadeDuration,
          p = i && o && s;
        return n.createElement(
          "div",
          { style: { paddingTop: p ? (o / i) * 100 + "%" : null } },
          r && r.length > 0
            ? n.createElement(
                "picture",
                null,
                r.map(function (e, t) {
                  return n.createElement(
                    n.Fragment,
                    { key: t },
                    e.srcSet && n.createElement("source", e)
                  );
                }),
                n.createElement(
                  "img",
                  a({}, l, {
                    className:
                      "iiz__img " +
                      (l.className || "") +
                      " " +
                      (c ? "iiz__img--hidden" : "") +
                      " " +
                      (p ? "iiz__img--abs" : ""),
                    style: {
                      transition:
                        "opacity 0ms linear " +
                        (c ? u : 0) +
                        "ms, visibility 0ms linear " +
                        (c ? u : 0) +
                        "ms",
                    },
                    src: t,
                    width: i,
                    height: o,
                  })
                )
              )
            : n.createElement(
                "img",
                a({}, l, {
                  className:
                    "iiz__img " +
                    (l.className || "") +
                    " " +
                    (c ? "iiz__img--hidden" : "") +
                    " " +
                    (p ? "iiz__img--abs" : ""),
                  style: {
                    transition:
                      "opacity 0ms linear " +
                      (c ? u : 0) +
                      "ms, visibility 0ms linear " +
                      (c ? u : 0) +
                      "ms",
                  },
                  src: t,
                  width: i,
                  height: o,
                })
              )
        );
      };
      i.propTypes = {};
      var o = function (e) {
        var t = e.src,
          r = e.fadeDuration,
          a = e.top,
          i = e.left,
          o = e.isZoomed,
          s = e.onLoad,
          l = e.onDragStart,
          c = e.onDragEnd,
          u = e.onClose,
          p = e.onFadeOut;
        return n.createElement(
          n.Fragment,
          null,
          n.createElement("img", {
            className: "iiz__zoom-img " + (o ? "iiz__zoom-img--visible" : ""),
            style: {
              top: a,
              left: i,
              transition:
                "opacity " + r + "ms linear, visibility " + r + "ms linear",
            },
            src: t,
            onLoad: s,
            onTouchStart: l,
            onTouchEnd: c,
            onMouseDown: l,
            onMouseUp: c,
            onTransitionEnd: p,
            draggable: "false",
            alt: "",
          }),
          u &&
            n.createElement("button", {
              className:
                "iiz__btn iiz__close " + (o ? "iiz__close--visible" : ""),
              style: {
                transition:
                  "opacity " + r + "ms linear, visibility " + r + "ms linear",
              },
              onClick: u,
              "aria-label": "Zoom Out",
            })
        );
      };
      o.propTypes = {};
      var s = r(3935),
        l = r(5697),
        c = r.n(l),
        u = function (e) {
          var t = e.children,
            r = (0, n.useState)(function () {
              var e = document.createElement("div");
              return e.classList.add("iiz__zoom-portal"), e;
            })[0];
          return (
            (0, n.useEffect)(
              function () {
                return (
                  document.body.appendChild(r),
                  function () {
                    return document.body.removeChild(r);
                  }
                );
              },
              [r]
            ),
            (0, s.createPortal)(t, r)
          );
        };
      u.propTypes = { children: c().element };
      var p = void 0,
        d = function (e) {
          var t = e.moveType,
            r = void 0 === t ? "pan" : t,
            a = e.zoomType,
            s = void 0 === a ? "click" : a,
            l = e.src,
            c = e.sources,
            d = e.width,
            h = e.height,
            f = e.hasSpacer,
            m = e.imgAttributes,
            g = e.zoomSrc,
            E = e.zoomScale,
            T = void 0 === E ? 1 : E,
            A = e.zoomPreload,
            b = e.fadeDuration,
            D = void 0 === b ? 150 : b,
            y = e.fullscreenOnMobile,
            _ = e.mobileBreakpoint,
            S = void 0 === _ ? 640 : _,
            C = e.hideCloseButton,
            k = e.hideHint,
            N = e.className,
            I = e.afterZoomIn,
            v = e.afterZoomOut,
            O = (0, n.useRef)(null),
            R = (0, n.useRef)(null),
            L = (0, n.useRef)({}),
            x = (0, n.useState)(A),
            w = x[0],
            P = x[1],
            M = (0, n.useState)(!1),
            B = M[0],
            F = M[1],
            U = (0, n.useState)(!1),
            H = U[0],
            q = U[1],
            G = (0, n.useState)(!1),
            Y = G[0],
            V = G[1],
            z = (0, n.useState)(!1),
            j = z[0],
            W = z[1],
            Q = (0, n.useState)(!1),
            K = Q[0],
            X = Q[1],
            $ = (0, n.useState)(!1),
            Z = $[0],
            J = $[1],
            ee = (0, n.useState)(r),
            et = ee[0],
            er = ee[1],
            en = (0, n.useState)(0),
            ea = en[0],
            ei = en[1],
            eo = (0, n.useState)(0),
            es = eo[0],
            el = eo[1],
            ec = function (e) {
              if (H) {
                B ? C && ef(e) : K || eA();
                return;
              }
              B && P(!0),
                R.current
                  ? (eu({ target: R.current }), eT(e.pageX, e.pageY))
                  : (L.current.onLoadCallback = eT.bind(p, e.pageX, e.pageY));
            },
            eu = function (e) {
              var t = eC(e.target, T);
              (R.current = e.target),
                R.current.setAttribute("width", t.width),
                R.current.setAttribute("height", t.height),
                (L.current.scaledDimensions = t),
                (L.current.bounds = eD(O.current, !1)),
                (L.current.ratios = e_(L.current.bounds, t)),
                L.current.onLoadCallback &&
                  (L.current.onLoadCallback(),
                  (L.current.onLoadCallback = null));
            },
            ep = function (e) {
              var t = e.pageX - L.current.offsets.x,
                r = e.pageY - L.current.offsets.y;
              (t = Math.max(Math.min(t, L.current.bounds.width), 0)),
                (r = Math.max(Math.min(r, L.current.bounds.height), 0)),
                ei(-(t * L.current.ratios.x)),
                el(-(r * L.current.ratios.y));
            },
            ed = (0, n.useCallback)(function (e) {
              e.stopPropagation();
              var t =
                  "number" == typeof e.pageX
                    ? e.pageX
                    : e.changedTouches[0].pageX,
                r =
                  "number" == typeof e.pageY
                    ? e.pageY
                    : e.changedTouches[0].pageY,
                n = t - L.current.offsets.x,
                a = r - L.current.offsets.y;
              (n = Math.max(
                Math.min(n, 0),
                -(
                  (L.current.scaledDimensions.width - L.current.bounds.width) *
                  1
                )
              )),
                (a = Math.max(
                  Math.min(a, 0),
                  -(
                    (L.current.scaledDimensions.height -
                      L.current.bounds.height) *
                    1
                  )
                )),
                ei(n),
                el(a);
            }, []),
            eh = function (e) {
              if ((W(!1), !B)) {
                var t = Math.abs(e.pageX - L.current.eventPosition.x),
                  r = Math.abs(e.pageY - L.current.eventPosition.y);
                X(t > 5 || r > 5);
              }
            },
            ef = function (e) {
              (!B && e.target.classList.contains("iiz__close")) ||
                (H && !Y && D ? J(!0) : em({}, !0)),
                eA();
            },
            em = function (e, t) {
              (t ||
                ("opacity" === e.propertyName &&
                  O.current.contains(e.target))) &&
                (((A && B) || !A) &&
                  ((R.current = null), (L.current = eb()), P(!1)),
                F(!1),
                V(!1),
                er(r),
                J(!1));
            },
            eg = function (e, t) {
              (L.current.offsets = ey(
                window.pageXOffset,
                window.pageYOffset,
                -L.current.bounds.left,
                -L.current.bounds.top
              )),
                ep({ pageX: e, pageY: t });
            },
            eE = function (e, t) {
              var r = -(
                  (e - (window.pageXOffset + L.current.bounds.left)) *
                  L.current.ratios.x
                ),
                n = -(
                  (t - (window.pageYOffset + L.current.bounds.top)) *
                  L.current.ratios.y
                );
              (r += Y ? (window.innerWidth - L.current.bounds.width) / 2 : 0),
                (n += Y
                  ? (window.innerHeight - L.current.bounds.height) / 2
                  : 0),
                (L.current.bounds = eD(O.current, Y)),
                (L.current.offsets = ey(0, 0, 0, 0)),
                ed({
                  changedTouches: [{ pageX: r, pageY: n }],
                  preventDefault: function () {},
                  stopPropagation: function () {},
                });
            },
            eT = function (e, t) {
              q(!0), "drag" === et ? eE(e, t) : eg(e, t), I && I();
            },
            eA = function () {
              q(!1), v && v();
            },
            eb = function () {
              return {
                onLoadCallback: null,
                bounds: {},
                offsets: {},
                ratios: {},
                eventPosition: {},
                scaledDimensions: {},
              };
            },
            eD = function (e, t) {
              return t
                ? {
                    width: window.innerWidth,
                    height: window.innerHeight,
                    left: 0,
                    top: 0,
                  }
                : e.getBoundingClientRect();
            },
            ey = function (e, t, r, n) {
              return { x: e - r, y: t - n };
            },
            e_ = function (e, t) {
              return {
                x: (t.width - e.width) / e.width,
                y: (t.height - e.height) / e.height,
              };
            },
            eS = function (e, t) {
              return (
                e &&
                window.matchMedia &&
                window.matchMedia("(max-width: " + t + "px)").matches
              );
            },
            eC = function (e, t) {
              return { width: e.naturalWidth * t, height: e.naturalHeight * t };
            },
            ek = {
              src: g || l,
              fadeDuration: Y ? 0 : D,
              top: es,
              left: ea,
              isZoomed: H,
              onLoad: eu,
              onDragStart:
                "drag" === et
                  ? function (e) {
                      var t =
                          "number" == typeof e.pageX
                            ? e.pageX
                            : e.changedTouches[0].pageX,
                        r =
                          "number" == typeof e.pageY
                            ? e.pageY
                            : e.changedTouches[0].pageY;
                      (L.current.offsets = ey(
                        t,
                        r,
                        R.current.offsetLeft,
                        R.current.offsetTop
                      )),
                        W(!0),
                        B ||
                          (L.current.eventPosition = {
                            x: e.pageX,
                            y: e.pageY,
                          });
                    }
                  : null,
              onDragEnd: "drag" === et ? eh : null,
              onClose: C || "drag" !== et ? null : ef,
              onFadeOut: Z ? em : null,
            };
          return (
            (0, n.useEffect)(function () {
              L.current = eb();
            }, []),
            (0, n.useEffect)(
              function () {
                eS(y, S) && P(!1);
              },
              [y, S]
            ),
            (0, n.useEffect)(
              function () {
                if (R.current) {
                  var e = B ? "touchmove" : "mousemove";
                  j
                    ? R.current.addEventListener(e, ed, { passive: !0 })
                    : R.current.removeEventListener(e, ed);
                }
              },
              [j, B, ed]
            ),
            n.createElement(
              "figure",
              {
                className:
                  "iiz " + ("drag" === et ? "iiz--drag" : "") + " " + (N || ""),
                style: { width: d },
                ref: O,
                onTouchStart: H
                  ? null
                  : function () {
                      F(!0), V(eS(y, S)), er("drag");
                    },
                onClick: ec,
                onMouseEnter: B
                  ? null
                  : function (e) {
                      P(!0), J(!1), "hover" !== s || H || ec(e);
                    },
                onMouseMove: "drag" !== et && H ? ep : null,
                onMouseLeave: B
                  ? null
                  : function (e) {
                      "drag" === et && H ? eh(e) : ef(e);
                    },
              },
              n.createElement(i, {
                src: l,
                sources: c,
                width: d,
                height: h,
                hasSpacer: f,
                imgAttributes: void 0 === m ? {} : m,
                fadeDuration: D,
                isZoomed: H,
              }),
              w &&
                n.createElement(
                  n.Fragment,
                  null,
                  Y
                    ? n.createElement(u, null, n.createElement(o, ek))
                    : n.createElement(o, ek)
                ),
              !k &&
                !H &&
                n.createElement("span", { className: "iiz__btn iiz__hint" })
            )
          );
        };
      d.propTypes = {};
      var h = d;
    },
    9317: function (e, t, r) {
      "use strict";
      r.d(t, {
        Q: function () {
          return v;
        },
      });
      var n = r(3366),
        a = r(7462),
        i = r(5068);
      function o(e, t, r) {
        if (r || 2 == arguments.length)
          for (var n, a = 0, i = t.length; a < i; a++)
            (!n && a in t) ||
              (n || (n = Array.prototype.slice.call(t, 0, a)), (n[a] = t[a]));
        return e.concat(n || Array.prototype.slice.call(t));
      }
      "function" == typeof SuppressedError && SuppressedError;
      var s = r(5202),
        l = new Map(),
        c = function (e) {
          return e.cloneNode(!0);
        },
        u = function () {
          return "file:" === window.location.protocol;
        },
        p = function (e, t, r) {
          var n = new XMLHttpRequest();
          (n.onreadystatechange = function () {
            try {
              if (!/\.svg/i.test(e) && 2 === n.readyState) {
                var t = n.getResponseHeader("Content-Type");
                if (!t) throw Error("Content type not found");
                var a = (0, s.Q)(t).type;
                if (!("image/svg+xml" === a || "text/plain" === a))
                  throw Error("Invalid content type: ".concat(a));
              }
              if (4 === n.readyState) {
                if (404 === n.status || null === n.responseXML)
                  throw Error(
                    u()
                      ? "Note: SVG injection ajax calls do not work locally without adjusting security settings in your browser. Or consider using a local webserver."
                      : "Unable to load SVG file: " + e
                  );
                if (200 === n.status || (u() && 0 === n.status)) r(null, n);
                else
                  throw Error(
                    "There was a problem injecting the SVG: " +
                      n.status +
                      " " +
                      n.statusText
                  );
              }
            } catch (e) {
              if ((n.abort(), e instanceof Error)) r(e, n);
              else throw e;
            }
          }),
            n.open("GET", e),
            (n.withCredentials = t),
            n.overrideMimeType && n.overrideMimeType("text/xml"),
            n.send();
        },
        d = {},
        h = function (e, t) {
          (d[e] = d[e] || []), d[e].push(t);
        },
        f = function (e) {
          for (
            var t = function (t, r) {
                setTimeout(function () {
                  if (Array.isArray(d[e])) {
                    var r = l.get(e),
                      n = d[e][t];
                    r instanceof SVGSVGElement && n(null, c(r)),
                      r instanceof Error && n(r),
                      t === d[e].length - 1 && delete d[e];
                  }
                }, 0);
              },
              r = 0,
              n = d[e].length;
            r < n;
            r++
          )
            t(r);
        },
        m = function (e, t, r) {
          if (l.has(e)) {
            var n = l.get(e);
            if (void 0 === n) {
              h(e, r);
              return;
            }
            if (n instanceof SVGSVGElement) {
              r(null, c(n));
              return;
            }
          }
          l.set(e, void 0),
            h(e, r),
            p(e, t, function (t, r) {
              var n;
              t
                ? l.set(e, t)
                : (null === (n = r.responseXML) || void 0 === n
                    ? void 0
                    : n.documentElement) instanceof SVGSVGElement &&
                  l.set(e, r.responseXML.documentElement),
                f(e);
            });
        },
        g = function (e, t, r) {
          p(e, t, function (e, t) {
            var n;
            e
              ? r(e)
              : (null === (n = t.responseXML) || void 0 === n
                  ? void 0
                  : n.documentElement) instanceof SVGSVGElement &&
                r(null, t.responseXML.documentElement);
          });
        },
        E = 0,
        T = [],
        A = {},
        b = "http://www.w3.org/1999/xlink",
        D = function (e, t, r, n, a, i, s) {
          var l = e.getAttribute("data-src") || e.getAttribute("src");
          if (!l) {
            s(Error("Invalid data-src or src attribute"));
            return;
          }
          if (-1 !== T.indexOf(e)) {
            T.splice(T.indexOf(e), 1), (e = null);
            return;
          }
          T.push(e),
            e.setAttribute("src", ""),
            (n ? m : g)(l, a, function (n, a) {
              if (!a) {
                T.splice(T.indexOf(e), 1), (e = null), s(n);
                return;
              }
              var c,
                u,
                p = e.getAttribute("id");
              p && a.setAttribute("id", p);
              var d = e.getAttribute("title");
              d && a.setAttribute("title", d);
              var h = e.getAttribute("width");
              h && a.setAttribute("width", h);
              var f = e.getAttribute("height");
              f && a.setAttribute("height", f);
              var m = Array.from(
                new Set(
                  o(
                    o(
                      o([], (a.getAttribute("class") || "").split(" "), !0),
                      ["injected-svg"],
                      !1
                    ),
                    (e.getAttribute("class") || "").split(" "),
                    !0
                  )
                )
              )
                .join(" ")
                .trim();
              a.setAttribute("class", m);
              var g = e.getAttribute("style");
              g && a.setAttribute("style", g), a.setAttribute("data-src", l);
              var D = [].filter.call(e.attributes, function (e) {
                return /^data-\w[\w-]*$/.test(e.name);
              });
              if (
                (Array.prototype.forEach.call(D, function (e) {
                  e.name && e.value && a.setAttribute(e.name, e.value);
                }),
                r)
              ) {
                var y,
                  _,
                  S,
                  C,
                  k,
                  N = {
                    clipPath: ["clip-path"],
                    "color-profile": ["color-profile"],
                    cursor: ["cursor"],
                    filter: ["filter"],
                    linearGradient: ["fill", "stroke"],
                    marker: [
                      "marker",
                      "marker-start",
                      "marker-mid",
                      "marker-end",
                    ],
                    mask: ["mask"],
                    path: [],
                    pattern: ["fill", "stroke"],
                    radialGradient: ["fill", "stroke"],
                  };
                Object.keys(N).forEach(function (e) {
                  (y = e), (S = N[e]), (_ = a.querySelectorAll(y + "[id]"));
                  for (var t = 0, r = _.length; t < r; t++)
                    !(function (e, t) {
                      (k = (C = _[e].id) + "-" + ++E),
                        Array.prototype.forEach.call(S, function (e) {
                          r = a.querySelectorAll("[" + e + '*="' + C + '"]');
                          for (var t = 0, n = r.length; t < n; t++) {
                            var i = r[t].getAttribute(e);
                            (!i ||
                              i.match(RegExp('url\\("?#' + C + '"?\\)'))) &&
                              r[t].setAttribute(e, "url(#" + k + ")");
                          }
                        });
                      for (
                        var r,
                          n = a.querySelectorAll("[*|href]"),
                          i = [],
                          o = 0,
                          s = n.length;
                        o < s;
                        o++
                      ) {
                        var l = n[o].getAttributeNS(b, "href");
                        l && l.toString() === "#" + _[e].id && i.push(n[o]);
                      }
                      for (var c = 0, u = i.length; c < u; c++)
                        i[c].setAttributeNS(b, "href", "#" + k);
                      _[e].id = k;
                    })(t);
                });
              }
              a.removeAttribute("xmlns:a");
              for (
                var I = a.querySelectorAll("script"),
                  v = [],
                  O = 0,
                  R = I.length;
                O < R;
                O++
              )
                ((u = I[O].getAttribute("type")) &&
                  "application/ecmascript" !== u &&
                  "application/javascript" !== u &&
                  "text/javascript" !== u) ||
                  ((c = I[O].innerText || I[O].textContent) && v.push(c),
                  a.removeChild(I[O]));
              if (v.length > 0 && ("always" === t || ("once" === t && !A[l]))) {
                for (var L = 0, x = v.length; L < x; L++)
                  Function(v[L])(window);
                A[l] = !0;
              }
              var w = a.querySelectorAll("style");
              if (
                (Array.prototype.forEach.call(w, function (e) {
                  e.textContent += "";
                }),
                a.setAttribute("xmlns", "http://www.w3.org/2000/svg"),
                a.setAttribute("xmlns:xlink", b),
                i(a),
                !e.parentNode)
              ) {
                T.splice(T.indexOf(e), 1),
                  (e = null),
                  s(Error("Parent node is null"));
                return;
              }
              e.parentNode.replaceChild(a, e),
                T.splice(T.indexOf(e), 1),
                (e = null),
                s(null, a);
            });
        },
        y = function (e, t) {
          var r = void 0 === t ? {} : t,
            n = r.afterAll,
            a = void 0 === n ? function () {} : n,
            i = r.afterEach,
            o = void 0 === i ? function () {} : i,
            s = r.beforeEach,
            l = void 0 === s ? function () {} : s,
            c = r.cacheRequests,
            u = void 0 === c || c,
            p = r.evalScripts,
            d = void 0 === p ? "never" : p,
            h = r.httpRequestWithCredentials,
            f = void 0 !== h && h,
            m = r.renumerateIRIElements,
            g = void 0 === m || m;
          if (e && "length" in e)
            for (var E = 0, T = 0, A = e.length; T < A; T++)
              D(e[T], d, g, u, f, l, function (t, r) {
                o(t, r), e && "length" in e && e.length === ++E && a(E);
              });
          else
            e
              ? D(e, d, g, u, f, l, function (t, r) {
                  o(t, r), a(1), (e = null);
                })
              : a(0);
        },
        _ = r(5697),
        S = r(7294),
        C = function (e, t) {
          for (var r in e) if (!(r in t)) return !0;
          for (var n in t) if (e[n] !== t[n]) return !0;
          return !1;
        },
        k = [
          "afterInjection",
          "beforeInjection",
          "desc",
          "evalScripts",
          "fallback",
          "httpRequestWithCredentials",
          "loading",
          "renumerateIRIElements",
          "src",
          "title",
          "useRequestCache",
          "wrapper",
        ],
        N = "http://www.w3.org/2000/svg",
        I = "http://www.w3.org/1999/xlink",
        v = (function (e) {
          function t() {
            for (var t, r = arguments.length, n = Array(r), a = 0; a < r; a++)
              n[a] = arguments[a];
            return (
              ((t = e.call.apply(e, [this].concat(n)) || this).initialState = {
                hasError: !1,
                isLoading: !0,
              }),
              (t.state = t.initialState),
              (t._isMounted = !1),
              (t.reactWrapper = void 0),
              (t.nonReactWrapper = void 0),
              (t.refCallback = function (e) {
                t.reactWrapper = e;
              }),
              t
            );
          }
          (0, i.Z)(t, e);
          var r = t.prototype;
          return (
            (r.renderSVG = function () {
              var e = this;
              if (
                this.reactWrapper instanceof
                (
                  (
                    (null == (t = this.reactWrapper)
                      ? void 0
                      : t.ownerDocument) || document
                  ).defaultView || window
                ).Node
              ) {
                var t,
                  r,
                  n,
                  a = this.props,
                  i = a.desc,
                  o = a.evalScripts,
                  s = a.httpRequestWithCredentials,
                  l = a.renumerateIRIElements,
                  c = a.src,
                  u = a.title,
                  p = a.useRequestCache,
                  d = this.props.onError,
                  h = this.props.beforeInjection,
                  f = this.props.afterInjection,
                  m = this.props.wrapper;
                "svg" === m
                  ? ((r = document.createElementNS(N, m)).setAttribute(
                      "xmlns",
                      N
                    ),
                    r.setAttribute("xmlns:xlink", I),
                    (n = document.createElementNS(N, m)))
                  : ((r = document.createElement(m)),
                    (n = document.createElement(m))),
                  r.appendChild(n),
                  (n.dataset.src = c),
                  (this.nonReactWrapper = this.reactWrapper.appendChild(r));
                var g = function (t) {
                  if ((e.removeSVG(), !e._isMounted)) {
                    d(t);
                    return;
                  }
                  e.setState(
                    function () {
                      return { hasError: !0, isLoading: !1 };
                    },
                    function () {
                      d(t);
                    }
                  );
                };
                y(n, {
                  afterEach: function (t, r) {
                    if (t) {
                      g(t);
                      return;
                    }
                    e._isMounted &&
                      e.setState(
                        function () {
                          return { isLoading: !1 };
                        },
                        function () {
                          try {
                            f(r);
                          } catch (e) {
                            g(e);
                          }
                        }
                      );
                  },
                  beforeEach: function (e) {
                    if ((e.setAttribute("role", "img"), i)) {
                      var t = e.querySelector(":scope > desc");
                      t && e.removeChild(t);
                      var r = document.createElement("desc");
                      (r.innerHTML = i), e.prepend(r);
                    }
                    if (u) {
                      var n = e.querySelector(":scope > title");
                      n && e.removeChild(n);
                      var a = document.createElement("title");
                      (a.innerHTML = u), e.prepend(a);
                    }
                    try {
                      h(e);
                    } catch (e) {
                      g(e);
                    }
                  },
                  cacheRequests: p,
                  evalScripts: o,
                  httpRequestWithCredentials: s,
                  renumerateIRIElements: l,
                });
              }
            }),
            (r.removeSVG = function () {
              var e;
              null != (e = this.nonReactWrapper) &&
                e.parentNode &&
                (this.nonReactWrapper.parentNode.removeChild(
                  this.nonReactWrapper
                ),
                (this.nonReactWrapper = null));
            }),
            (r.componentDidMount = function () {
              (this._isMounted = !0), this.renderSVG();
            }),
            (r.componentDidUpdate = function (e) {
              var t = this;
              C((0, a.Z)({}, e), this.props) &&
                this.setState(
                  function () {
                    return t.initialState;
                  },
                  function () {
                    t.removeSVG(), t.renderSVG();
                  }
                );
            }),
            (r.componentWillUnmount = function () {
              (this._isMounted = !1), this.removeSVG();
            }),
            (r.render = function () {
              var e = this.props;
              e.afterInjection, e.beforeInjection, e.desc, e.evalScripts;
              var t = e.fallback;
              e.httpRequestWithCredentials;
              var r = e.loading;
              e.renumerateIRIElements, e.src, e.title, e.useRequestCache;
              var i = e.wrapper,
                o = (0, n.Z)(e, k);
              return S.createElement(
                i,
                (0, a.Z)(
                  {},
                  o,
                  { ref: this.refCallback },
                  "svg" === i ? { xmlns: N, xmlnsXlink: I } : {}
                ),
                this.state.isLoading && r && S.createElement(r, null),
                this.state.hasError && t && S.createElement(t, null)
              );
            }),
            t
          );
        })(S.Component);
      (v.defaultProps = {
        afterInjection: function () {},
        beforeInjection: function () {},
        desc: "",
        evalScripts: "never",
        fallback: null,
        httpRequestWithCredentials: !1,
        loading: null,
        onError: function () {},
        renumerateIRIElements: !0,
        title: "",
        useRequestCache: !0,
        wrapper: "div",
      }),
        (v.propTypes = {
          afterInjection: _.func,
          beforeInjection: _.func,
          desc: _.string,
          evalScripts: _.oneOf(["always", "once", "never"]),
          fallback: _.oneOfType([_.func, _.object, _.string]),
          httpRequestWithCredentials: _.bool,
          loading: _.oneOfType([_.func, _.object, _.string]),
          onError: _.func,
          renumerateIRIElements: _.bool,
          src: _.string.isRequired,
          title: _.string,
          useRequestCache: _.bool,
          wrapper: _.oneOf(["div", "span", "svg"]),
        });
    },
    5174: function (e, t, r) {
      "use strict";
      var n =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.default = function (e, t) {
          var r = null;
          if (!e || "string" != typeof e) return r;
          var n = (0, a.default)(e),
            i = "function" == typeof t;
          return (
            n.forEach(function (e) {
              if ("declaration" === e.type) {
                var n = e.property,
                  a = e.value;
                i ? t(n, a, e) : a && ((r = r || {})[n] = a);
              }
            }),
            r
          );
        });
      var a = n(r(8139));
    },
    1742: function (e) {
      e.exports = function () {
        var e = document.getSelection();
        if (!e.rangeCount) return function () {};
        for (
          var t = document.activeElement, r = [], n = 0;
          n < e.rangeCount;
          n++
        )
          r.push(e.getRangeAt(n));
        switch (t.tagName.toUpperCase()) {
          case "INPUT":
          case "TEXTAREA":
            t.blur();
            break;
          default:
            t = null;
        }
        return (
          e.removeAllRanges(),
          function () {
            "Caret" === e.type && e.removeAllRanges(),
              e.rangeCount ||
                r.forEach(function (t) {
                  e.addRange(t);
                }),
              t && t.focus();
          }
        );
      };
    },
    5068: function (e, t, r) {
      "use strict";
      function n(e, t) {
        return (n = Object.setPrototypeOf
          ? Object.setPrototypeOf.bind()
          : function (e, t) {
              return (e.__proto__ = t), e;
            })(e, t);
      }
      function a(e, t) {
        (e.prototype = Object.create(t.prototype)),
          (e.prototype.constructor = e),
          n(e, t);
      }
      r.d(t, {
        Z: function () {
          return a;
        },
      });
    },
    2835: function (e, t, r) {
      "use strict";
      r.d(t, {
        ZP: function () {
          return d;
        },
      });
      let n = "object" == typeof self ? self : globalThis,
        a = (e, t) => {
          let r = (t, r) => (e.set(r, t), t),
            a = (i) => {
              if (e.has(i)) return e.get(i);
              let [o, s] = t[i];
              switch (o) {
                case 0:
                case -1:
                  return r(s, i);
                case 1: {
                  let e = r([], i);
                  for (let t of s) e.push(a(t));
                  return e;
                }
                case 2: {
                  let e = r({}, i);
                  for (let [t, r] of s) e[a(t)] = a(r);
                  return e;
                }
                case 3:
                  return r(new Date(s), i);
                case 4: {
                  let { source: e, flags: t } = s;
                  return r(new RegExp(e, t), i);
                }
                case 5: {
                  let e = r(new Map(), i);
                  for (let [t, r] of s) e.set(a(t), a(r));
                  return e;
                }
                case 6: {
                  let e = r(new Set(), i);
                  for (let t of s) e.add(a(t));
                  return e;
                }
                case 7: {
                  let { name: e, message: t } = s;
                  return r(new n[e](t), i);
                }
                case 8:
                  return r(BigInt(s), i);
                case "BigInt":
                  return r(Object(BigInt(s)), i);
              }
              return r(new n[o](s), i);
            };
          return a;
        },
        i = (e) => a(new Map(), e)(0),
        { toString: o } = {},
        { keys: s } = Object,
        l = (e) => {
          let t = typeof e;
          if ("object" !== t || !e) return [0, t];
          let r = o.call(e).slice(8, -1);
          switch (r) {
            case "Array":
              return [1, ""];
            case "Object":
              return [2, ""];
            case "Date":
              return [3, ""];
            case "RegExp":
              return [4, ""];
            case "Map":
              return [5, ""];
            case "Set":
              return [6, ""];
          }
          return r.includes("Array")
            ? [1, r]
            : r.includes("Error")
            ? [7, r]
            : [2, r];
        },
        c = ([e, t]) => 0 === e && ("function" === t || "symbol" === t),
        u = (e, t, r, n) => {
          let a = (e, t) => {
              let a = n.push(e) - 1;
              return r.set(t, a), a;
            },
            i = (n) => {
              if (r.has(n)) return r.get(n);
              let [o, u] = l(n);
              switch (o) {
                case 0: {
                  let t = n;
                  switch (u) {
                    case "bigint":
                      (o = 8), (t = n.toString());
                      break;
                    case "function":
                    case "symbol":
                      if (e) throw TypeError("unable to serialize " + u);
                      t = null;
                      break;
                    case "undefined":
                      return a([-1], n);
                  }
                  return a([o, t], n);
                }
                case 1: {
                  if (u) return a([u, [...n]], n);
                  let e = [],
                    t = a([o, e], n);
                  for (let t of n) e.push(i(t));
                  return t;
                }
                case 2: {
                  if (u)
                    switch (u) {
                      case "BigInt":
                        return a([u, n.toString()], n);
                      case "Boolean":
                      case "Number":
                      case "String":
                        return a([u, n.valueOf()], n);
                    }
                  if (t && "toJSON" in n) return i(n.toJSON());
                  let r = [],
                    p = a([o, r], n);
                  for (let t of s(n))
                    (e || !c(l(n[t]))) && r.push([i(t), i(n[t])]);
                  return p;
                }
                case 3:
                  return a([o, n.toISOString()], n);
                case 4: {
                  let { source: e, flags: t } = n;
                  return a([o, { source: e, flags: t }], n);
                }
                case 5: {
                  let t = [],
                    r = a([o, t], n);
                  for (let [r, a] of n)
                    (e || !(c(l(r)) || c(l(a)))) && t.push([i(r), i(a)]);
                  return r;
                }
                case 6: {
                  let t = [],
                    r = a([o, t], n);
                  for (let r of n) (e || !c(l(r))) && t.push(i(r));
                  return r;
                }
              }
              let { message: p } = n;
              return a([o, { name: u, message: p }], n);
            };
          return i;
        },
        p = (e, { json: t, lossy: r } = {}) => {
          let n = [];
          return u(!(t || r), !!t, new Map(), n)(e), n;
        };
      var d =
        "function" == typeof structuredClone
          ? (e, t) =>
              t && ("json" in t || "lossy" in t)
                ? i(p(e, t))
                : structuredClone(e)
          : (e, t) => i(p(e, t));
    },
    5668: function (e, t, r) {
      "use strict";
      function n(e) {
        let t = [],
          r = String(e || ""),
          n = r.indexOf(","),
          a = 0,
          i = !1;
        for (; !i; ) {
          -1 === n && ((n = r.length), (i = !0));
          let e = r.slice(a, n).trim();
          (e || !i) && t.push(e), (a = n + 1), (n = r.indexOf(",", a));
        }
        return t;
      }
      function a(e, t) {
        let r = t || {};
        return ("" === e[e.length - 1] ? [...e, ""] : e)
          .join((r.padRight ? " " : "") + "," + (!1 === r.padLeft ? "" : " "))
          .trim();
      }
      r.d(t, {
        P: function () {
          return a;
        },
        Q: function () {
          return n;
        },
      });
    },
    4345: function (e, t, r) {
      "use strict";
      function n() {}
      function a() {}
      r.d(t, {
        ok: function () {
          return n;
        },
        t1: function () {
          return a;
        },
      });
    },
    1634: function (e, t, r) {
      "use strict";
      r.d(t, {
        dy: function () {
          return T;
        },
        YP: function () {
          return A;
        },
      });
      class n {
        constructor(e, t, r) {
          (this.property = e), (this.normal = t), r && (this.space = r);
        }
      }
      function a(e, t) {
        let r = {},
          a = {},
          i = -1;
        for (; ++i < e.length; )
          Object.assign(r, e[i].property), Object.assign(a, e[i].normal);
        return new n(r, a, t);
      }
      (n.prototype.property = {}),
        (n.prototype.normal = {}),
        (n.prototype.space = null);
      var i = r(3859),
        o = r(5729);
      let s = {}.hasOwnProperty;
      function l(e) {
        let t;
        let r = {},
          a = {};
        for (t in e.properties)
          if (s.call(e.properties, t)) {
            let n = e.properties[t],
              s = new o.I(t, e.transform(e.attributes || {}, t), n, e.space);
            e.mustUseProperty &&
              e.mustUseProperty.includes(t) &&
              (s.mustUseProperty = !0),
              (r[t] = s),
              (a[(0, i.F)(t)] = t),
              (a[(0, i.F)(s.attribute)] = t);
          }
        return new n(r, a, e.space);
      }
      let c = l({
          space: "xlink",
          transform: (e, t) => "xlink:" + t.slice(5).toLowerCase(),
          properties: {
            xLinkActuate: null,
            xLinkArcRole: null,
            xLinkHref: null,
            xLinkRole: null,
            xLinkShow: null,
            xLinkTitle: null,
            xLinkType: null,
          },
        }),
        u = l({
          space: "xml",
          transform: (e, t) => "xml:" + t.slice(3).toLowerCase(),
          properties: { xmlLang: null, xmlBase: null, xmlSpace: null },
        });
      function p(e, t) {
        return t in e ? e[t] : t;
      }
      function d(e, t) {
        return p(e, t.toLowerCase());
      }
      let h = l({
        space: "xmlns",
        attributes: { xmlnsxlink: "xmlns:xlink" },
        transform: d,
        properties: { xmlns: null, xmlnsXLink: null },
      });
      var f = r(7312);
      let m = l({
          transform: (e, t) =>
            "role" === t ? t : "aria-" + t.slice(4).toLowerCase(),
          properties: {
            ariaActiveDescendant: null,
            ariaAtomic: f.booleanish,
            ariaAutoComplete: null,
            ariaBusy: f.booleanish,
            ariaChecked: f.booleanish,
            ariaColCount: f.number,
            ariaColIndex: f.number,
            ariaColSpan: f.number,
            ariaControls: f.spaceSeparated,
            ariaCurrent: null,
            ariaDescribedBy: f.spaceSeparated,
            ariaDetails: null,
            ariaDisabled: f.booleanish,
            ariaDropEffect: f.spaceSeparated,
            ariaErrorMessage: null,
            ariaExpanded: f.booleanish,
            ariaFlowTo: f.spaceSeparated,
            ariaGrabbed: f.booleanish,
            ariaHasPopup: null,
            ariaHidden: f.booleanish,
            ariaInvalid: null,
            ariaKeyShortcuts: null,
            ariaLabel: null,
            ariaLabelledBy: f.spaceSeparated,
            ariaLevel: f.number,
            ariaLive: null,
            ariaModal: f.booleanish,
            ariaMultiLine: f.booleanish,
            ariaMultiSelectable: f.booleanish,
            ariaOrientation: null,
            ariaOwns: f.spaceSeparated,
            ariaPlaceholder: null,
            ariaPosInSet: f.number,
            ariaPressed: f.booleanish,
            ariaReadOnly: f.booleanish,
            ariaRelevant: null,
            ariaRequired: f.booleanish,
            ariaRoleDescription: f.spaceSeparated,
            ariaRowCount: f.number,
            ariaRowIndex: f.number,
            ariaRowSpan: f.number,
            ariaSelected: f.booleanish,
            ariaSetSize: f.number,
            ariaSort: null,
            ariaValueMax: f.number,
            ariaValueMin: f.number,
            ariaValueNow: f.number,
            ariaValueText: null,
            role: null,
          },
        }),
        g = l({
          space: "html",
          attributes: {
            acceptcharset: "accept-charset",
            classname: "class",
            htmlfor: "for",
            httpequiv: "http-equiv",
          },
          transform: d,
          mustUseProperty: ["checked", "multiple", "muted", "selected"],
          properties: {
            abbr: null,
            accept: f.commaSeparated,
            acceptCharset: f.spaceSeparated,
            accessKey: f.spaceSeparated,
            action: null,
            allow: null,
            allowFullScreen: f.boolean,
            allowPaymentRequest: f.boolean,
            allowUserMedia: f.boolean,
            alt: null,
            as: null,
            async: f.boolean,
            autoCapitalize: null,
            autoComplete: f.spaceSeparated,
            autoFocus: f.boolean,
            autoPlay: f.boolean,
            blocking: f.spaceSeparated,
            capture: null,
            charSet: null,
            checked: f.boolean,
            cite: null,
            className: f.spaceSeparated,
            cols: f.number,
            colSpan: null,
            content: null,
            contentEditable: f.booleanish,
            controls: f.boolean,
            controlsList: f.spaceSeparated,
            coords: f.number | f.commaSeparated,
            crossOrigin: null,
            data: null,
            dateTime: null,
            decoding: null,
            default: f.boolean,
            defer: f.boolean,
            dir: null,
            dirName: null,
            disabled: f.boolean,
            download: f.overloadedBoolean,
            draggable: f.booleanish,
            encType: null,
            enterKeyHint: null,
            fetchPriority: null,
            form: null,
            formAction: null,
            formEncType: null,
            formMethod: null,
            formNoValidate: f.boolean,
            formTarget: null,
            headers: f.spaceSeparated,
            height: f.number,
            hidden: f.boolean,
            high: f.number,
            href: null,
            hrefLang: null,
            htmlFor: f.spaceSeparated,
            httpEquiv: f.spaceSeparated,
            id: null,
            imageSizes: null,
            imageSrcSet: null,
            inert: f.boolean,
            inputMode: null,
            integrity: null,
            is: null,
            isMap: f.boolean,
            itemId: null,
            itemProp: f.spaceSeparated,
            itemRef: f.spaceSeparated,
            itemScope: f.boolean,
            itemType: f.spaceSeparated,
            kind: null,
            label: null,
            lang: null,
            language: null,
            list: null,
            loading: null,
            loop: f.boolean,
            low: f.number,
            manifest: null,
            max: null,
            maxLength: f.number,
            media: null,
            method: null,
            min: null,
            minLength: f.number,
            multiple: f.boolean,
            muted: f.boolean,
            name: null,
            nonce: null,
            noModule: f.boolean,
            noValidate: f.boolean,
            onAbort: null,
            onAfterPrint: null,
            onAuxClick: null,
            onBeforeMatch: null,
            onBeforePrint: null,
            onBeforeToggle: null,
            onBeforeUnload: null,
            onBlur: null,
            onCancel: null,
            onCanPlay: null,
            onCanPlayThrough: null,
            onChange: null,
            onClick: null,
            onClose: null,
            onContextLost: null,
            onContextMenu: null,
            onContextRestored: null,
            onCopy: null,
            onCueChange: null,
            onCut: null,
            onDblClick: null,
            onDrag: null,
            onDragEnd: null,
            onDragEnter: null,
            onDragExit: null,
            onDragLeave: null,
            onDragOver: null,
            onDragStart: null,
            onDrop: null,
            onDurationChange: null,
            onEmptied: null,
            onEnded: null,
            onError: null,
            onFocus: null,
            onFormData: null,
            onHashChange: null,
            onInput: null,
            onInvalid: null,
            onKeyDown: null,
            onKeyPress: null,
            onKeyUp: null,
            onLanguageChange: null,
            onLoad: null,
            onLoadedData: null,
            onLoadedMetadata: null,
            onLoadEnd: null,
            onLoadStart: null,
            onMessage: null,
            onMessageError: null,
            onMouseDown: null,
            onMouseEnter: null,
            onMouseLeave: null,
            onMouseMove: null,
            onMouseOut: null,
            onMouseOver: null,
            onMouseUp: null,
            onOffline: null,
            onOnline: null,
            onPageHide: null,
            onPageShow: null,
            onPaste: null,
            onPause: null,
            onPlay: null,
            onPlaying: null,
            onPopState: null,
            onProgress: null,
            onRateChange: null,
            onRejectionHandled: null,
            onReset: null,
            onResize: null,
            onScroll: null,
            onScrollEnd: null,
            onSecurityPolicyViolation: null,
            onSeeked: null,
            onSeeking: null,
            onSelect: null,
            onSlotChange: null,
            onStalled: null,
            onStorage: null,
            onSubmit: null,
            onSuspend: null,
            onTimeUpdate: null,
            onToggle: null,
            onUnhandledRejection: null,
            onUnload: null,
            onVolumeChange: null,
            onWaiting: null,
            onWheel: null,
            open: f.boolean,
            optimum: f.number,
            pattern: null,
            ping: f.spaceSeparated,
            placeholder: null,
            playsInline: f.boolean,
            popover: null,
            popoverTarget: null,
            popoverTargetAction: null,
            poster: null,
            preload: null,
            readOnly: f.boolean,
            referrerPolicy: null,
            rel: f.spaceSeparated,
            required: f.boolean,
            reversed: f.boolean,
            rows: f.number,
            rowSpan: f.number,
            sandbox: f.spaceSeparated,
            scope: null,
            scoped: f.boolean,
            seamless: f.boolean,
            selected: f.boolean,
            shadowRootClonable: f.boolean,
            shadowRootDelegatesFocus: f.boolean,
            shadowRootMode: null,
            shape: null,
            size: f.number,
            sizes: null,
            slot: null,
            span: f.number,
            spellCheck: f.booleanish,
            src: null,
            srcDoc: null,
            srcLang: null,
            srcSet: null,
            start: f.number,
            step: null,
            style: null,
            tabIndex: f.number,
            target: null,
            title: null,
            translate: null,
            type: null,
            typeMustMatch: f.boolean,
            useMap: null,
            value: f.booleanish,
            width: f.number,
            wrap: null,
            writingSuggestions: null,
            align: null,
            aLink: null,
            archive: f.spaceSeparated,
            axis: null,
            background: null,
            bgColor: null,
            border: f.number,
            borderColor: null,
            bottomMargin: f.number,
            cellPadding: null,
            cellSpacing: null,
            char: null,
            charOff: null,
            classId: null,
            clear: null,
            code: null,
            codeBase: null,
            codeType: null,
            color: null,
            compact: f.boolean,
            declare: f.boolean,
            event: null,
            face: null,
            frame: null,
            frameBorder: null,
            hSpace: f.number,
            leftMargin: f.number,
            link: null,
            longDesc: null,
            lowSrc: null,
            marginHeight: f.number,
            marginWidth: f.number,
            noResize: f.boolean,
            noHref: f.boolean,
            noShade: f.boolean,
            noWrap: f.boolean,
            object: null,
            profile: null,
            prompt: null,
            rev: null,
            rightMargin: f.number,
            rules: null,
            scheme: null,
            scrolling: f.booleanish,
            standby: null,
            summary: null,
            text: null,
            topMargin: f.number,
            valueType: null,
            version: null,
            vAlign: null,
            vLink: null,
            vSpace: f.number,
            allowTransparency: null,
            autoCorrect: null,
            autoSave: null,
            disablePictureInPicture: f.boolean,
            disableRemotePlayback: f.boolean,
            prefix: null,
            property: null,
            results: f.number,
            security: null,
            unselectable: null,
          },
        }),
        E = l({
          space: "svg",
          attributes: {
            accentHeight: "accent-height",
            alignmentBaseline: "alignment-baseline",
            arabicForm: "arabic-form",
            baselineShift: "baseline-shift",
            capHeight: "cap-height",
            className: "class",
            clipPath: "clip-path",
            clipRule: "clip-rule",
            colorInterpolation: "color-interpolation",
            colorInterpolationFilters: "color-interpolation-filters",
            colorProfile: "color-profile",
            colorRendering: "color-rendering",
            crossOrigin: "crossorigin",
            dataType: "datatype",
            dominantBaseline: "dominant-baseline",
            enableBackground: "enable-background",
            fillOpacity: "fill-opacity",
            fillRule: "fill-rule",
            floodColor: "flood-color",
            floodOpacity: "flood-opacity",
            fontFamily: "font-family",
            fontSize: "font-size",
            fontSizeAdjust: "font-size-adjust",
            fontStretch: "font-stretch",
            fontStyle: "font-style",
            fontVariant: "font-variant",
            fontWeight: "font-weight",
            glyphName: "glyph-name",
            glyphOrientationHorizontal: "glyph-orientation-horizontal",
            glyphOrientationVertical: "glyph-orientation-vertical",
            hrefLang: "hreflang",
            horizAdvX: "horiz-adv-x",
            horizOriginX: "horiz-origin-x",
            horizOriginY: "horiz-origin-y",
            imageRendering: "image-rendering",
            letterSpacing: "letter-spacing",
            lightingColor: "lighting-color",
            markerEnd: "marker-end",
            markerMid: "marker-mid",
            markerStart: "marker-start",
            navDown: "nav-down",
            navDownLeft: "nav-down-left",
            navDownRight: "nav-down-right",
            navLeft: "nav-left",
            navNext: "nav-next",
            navPrev: "nav-prev",
            navRight: "nav-right",
            navUp: "nav-up",
            navUpLeft: "nav-up-left",
            navUpRight: "nav-up-right",
            onAbort: "onabort",
            onActivate: "onactivate",
            onAfterPrint: "onafterprint",
            onBeforePrint: "onbeforeprint",
            onBegin: "onbegin",
            onCancel: "oncancel",
            onCanPlay: "oncanplay",
            onCanPlayThrough: "oncanplaythrough",
            onChange: "onchange",
            onClick: "onclick",
            onClose: "onclose",
            onCopy: "oncopy",
            onCueChange: "oncuechange",
            onCut: "oncut",
            onDblClick: "ondblclick",
            onDrag: "ondrag",
            onDragEnd: "ondragend",
            onDragEnter: "ondragenter",
            onDragExit: "ondragexit",
            onDragLeave: "ondragleave",
            onDragOver: "ondragover",
            onDragStart: "ondragstart",
            onDrop: "ondrop",
            onDurationChange: "ondurationchange",
            onEmptied: "onemptied",
            onEnd: "onend",
            onEnded: "onended",
            onError: "onerror",
            onFocus: "onfocus",
            onFocusIn: "onfocusin",
            onFocusOut: "onfocusout",
            onHashChange: "onhashchange",
            onInput: "oninput",
            onInvalid: "oninvalid",
            onKeyDown: "onkeydown",
            onKeyPress: "onkeypress",
            onKeyUp: "onkeyup",
            onLoad: "onload",
            onLoadedData: "onloadeddata",
            onLoadedMetadata: "onloadedmetadata",
            onLoadStart: "onloadstart",
            onMessage: "onmessage",
            onMouseDown: "onmousedown",
            onMouseEnter: "onmouseenter",
            onMouseLeave: "onmouseleave",
            onMouseMove: "onmousemove",
            onMouseOut: "onmouseout",
            onMouseOver: "onmouseover",
            onMouseUp: "onmouseup",
            onMouseWheel: "onmousewheel",
            onOffline: "onoffline",
            onOnline: "ononline",
            onPageHide: "onpagehide",
            onPageShow: "onpageshow",
            onPaste: "onpaste",
            onPause: "onpause",
            onPlay: "onplay",
            onPlaying: "onplaying",
            onPopState: "onpopstate",
            onProgress: "onprogress",
            onRateChange: "onratechange",
            onRepeat: "onrepeat",
            onReset: "onreset",
            onResize: "onresize",
            onScroll: "onscroll",
            onSeeked: "onseeked",
            onSeeking: "onseeking",
            onSelect: "onselect",
            onShow: "onshow",
            onStalled: "onstalled",
            onStorage: "onstorage",
            onSubmit: "onsubmit",
            onSuspend: "onsuspend",
            onTimeUpdate: "ontimeupdate",
            onToggle: "ontoggle",
            onUnload: "onunload",
            onVolumeChange: "onvolumechange",
            onWaiting: "onwaiting",
            onZoom: "onzoom",
            overlinePosition: "overline-position",
            overlineThickness: "overline-thickness",
            paintOrder: "paint-order",
            panose1: "panose-1",
            pointerEvents: "pointer-events",
            referrerPolicy: "referrerpolicy",
            renderingIntent: "rendering-intent",
            shapeRendering: "shape-rendering",
            stopColor: "stop-color",
            stopOpacity: "stop-opacity",
            strikethroughPosition: "strikethrough-position",
            strikethroughThickness: "strikethrough-thickness",
            strokeDashArray: "stroke-dasharray",
            strokeDashOffset: "stroke-dashoffset",
            strokeLineCap: "stroke-linecap",
            strokeLineJoin: "stroke-linejoin",
            strokeMiterLimit: "stroke-miterlimit",
            strokeOpacity: "stroke-opacity",
            strokeWidth: "stroke-width",
            tabIndex: "tabindex",
            textAnchor: "text-anchor",
            textDecoration: "text-decoration",
            textRendering: "text-rendering",
            transformOrigin: "transform-origin",
            typeOf: "typeof",
            underlinePosition: "underline-position",
            underlineThickness: "underline-thickness",
            unicodeBidi: "unicode-bidi",
            unicodeRange: "unicode-range",
            unitsPerEm: "units-per-em",
            vAlphabetic: "v-alphabetic",
            vHanging: "v-hanging",
            vIdeographic: "v-ideographic",
            vMathematical: "v-mathematical",
            vectorEffect: "vector-effect",
            vertAdvY: "vert-adv-y",
            vertOriginX: "vert-origin-x",
            vertOriginY: "vert-origin-y",
            wordSpacing: "word-spacing",
            writingMode: "writing-mode",
            xHeight: "x-height",
            playbackOrder: "playbackorder",
            timelineBegin: "timelinebegin",
          },
          transform: p,
          properties: {
            about: f.commaOrSpaceSeparated,
            accentHeight: f.number,
            accumulate: null,
            additive: null,
            alignmentBaseline: null,
            alphabetic: f.number,
            amplitude: f.number,
            arabicForm: null,
            ascent: f.number,
            attributeName: null,
            attributeType: null,
            azimuth: f.number,
            bandwidth: null,
            baselineShift: null,
            baseFrequency: null,
            baseProfile: null,
            bbox: null,
            begin: null,
            bias: f.number,
            by: null,
            calcMode: null,
            capHeight: f.number,
            className: f.spaceSeparated,
            clip: null,
            clipPath: null,
            clipPathUnits: null,
            clipRule: null,
            color: null,
            colorInterpolation: null,
            colorInterpolationFilters: null,
            colorProfile: null,
            colorRendering: null,
            content: null,
            contentScriptType: null,
            contentStyleType: null,
            crossOrigin: null,
            cursor: null,
            cx: null,
            cy: null,
            d: null,
            dataType: null,
            defaultAction: null,
            descent: f.number,
            diffuseConstant: f.number,
            direction: null,
            display: null,
            dur: null,
            divisor: f.number,
            dominantBaseline: null,
            download: f.boolean,
            dx: null,
            dy: null,
            edgeMode: null,
            editable: null,
            elevation: f.number,
            enableBackground: null,
            end: null,
            event: null,
            exponent: f.number,
            externalResourcesRequired: null,
            fill: null,
            fillOpacity: f.number,
            fillRule: null,
            filter: null,
            filterRes: null,
            filterUnits: null,
            floodColor: null,
            floodOpacity: null,
            focusable: null,
            focusHighlight: null,
            fontFamily: null,
            fontSize: null,
            fontSizeAdjust: null,
            fontStretch: null,
            fontStyle: null,
            fontVariant: null,
            fontWeight: null,
            format: null,
            fr: null,
            from: null,
            fx: null,
            fy: null,
            g1: f.commaSeparated,
            g2: f.commaSeparated,
            glyphName: f.commaSeparated,
            glyphOrientationHorizontal: null,
            glyphOrientationVertical: null,
            glyphRef: null,
            gradientTransform: null,
            gradientUnits: null,
            handler: null,
            hanging: f.number,
            hatchContentUnits: null,
            hatchUnits: null,
            height: null,
            href: null,
            hrefLang: null,
            horizAdvX: f.number,
            horizOriginX: f.number,
            horizOriginY: f.number,
            id: null,
            ideographic: f.number,
            imageRendering: null,
            initialVisibility: null,
            in: null,
            in2: null,
            intercept: f.number,
            k: f.number,
            k1: f.number,
            k2: f.number,
            k3: f.number,
            k4: f.number,
            kernelMatrix: f.commaOrSpaceSeparated,
            kernelUnitLength: null,
            keyPoints: null,
            keySplines: null,
            keyTimes: null,
            kerning: null,
            lang: null,
            lengthAdjust: null,
            letterSpacing: null,
            lightingColor: null,
            limitingConeAngle: f.number,
            local: null,
            markerEnd: null,
            markerMid: null,
            markerStart: null,
            markerHeight: null,
            markerUnits: null,
            markerWidth: null,
            mask: null,
            maskContentUnits: null,
            maskUnits: null,
            mathematical: null,
            max: null,
            media: null,
            mediaCharacterEncoding: null,
            mediaContentEncodings: null,
            mediaSize: f.number,
            mediaTime: null,
            method: null,
            min: null,
            mode: null,
            name: null,
            navDown: null,
            navDownLeft: null,
            navDownRight: null,
            navLeft: null,
            navNext: null,
            navPrev: null,
            navRight: null,
            navUp: null,
            navUpLeft: null,
            navUpRight: null,
            numOctaves: null,
            observer: null,
            offset: null,
            onAbort: null,
            onActivate: null,
            onAfterPrint: null,
            onBeforePrint: null,
            onBegin: null,
            onCancel: null,
            onCanPlay: null,
            onCanPlayThrough: null,
            onChange: null,
            onClick: null,
            onClose: null,
            onCopy: null,
            onCueChange: null,
            onCut: null,
            onDblClick: null,
            onDrag: null,
            onDragEnd: null,
            onDragEnter: null,
            onDragExit: null,
            onDragLeave: null,
            onDragOver: null,
            onDragStart: null,
            onDrop: null,
            onDurationChange: null,
            onEmptied: null,
            onEnd: null,
            onEnded: null,
            onError: null,
            onFocus: null,
            onFocusIn: null,
            onFocusOut: null,
            onHashChange: null,
            onInput: null,
            onInvalid: null,
            onKeyDown: null,
            onKeyPress: null,
            onKeyUp: null,
            onLoad: null,
            onLoadedData: null,
            onLoadedMetadata: null,
            onLoadStart: null,
            onMessage: null,
            onMouseDown: null,
            onMouseEnter: null,
            onMouseLeave: null,
            onMouseMove: null,
            onMouseOut: null,
            onMouseOver: null,
            onMouseUp: null,
            onMouseWheel: null,
            onOffline: null,
            onOnline: null,
            onPageHide: null,
            onPageShow: null,
            onPaste: null,
            onPause: null,
            onPlay: null,
            onPlaying: null,
            onPopState: null,
            onProgress: null,
            onRateChange: null,
            onRepeat: null,
            onReset: null,
            onResize: null,
            onScroll: null,
            onSeeked: null,
            onSeeking: null,
            onSelect: null,
            onShow: null,
            onStalled: null,
            onStorage: null,
            onSubmit: null,
            onSuspend: null,
            onTimeUpdate: null,
            onToggle: null,
            onUnload: null,
            onVolumeChange: null,
            onWaiting: null,
            onZoom: null,
            opacity: null,
            operator: null,
            order: null,
            orient: null,
            orientation: null,
            origin: null,
            overflow: null,
            overlay: null,
            overlinePosition: f.number,
            overlineThickness: f.number,
            paintOrder: null,
            panose1: null,
            path: null,
            pathLength: f.number,
            patternContentUnits: null,
            patternTransform: null,
            patternUnits: null,
            phase: null,
            ping: f.spaceSeparated,
            pitch: null,
            playbackOrder: null,
            pointerEvents: null,
            points: null,
            pointsAtX: f.number,
            pointsAtY: f.number,
            pointsAtZ: f.number,
            preserveAlpha: null,
            preserveAspectRatio: null,
            primitiveUnits: null,
            propagate: null,
            property: f.commaOrSpaceSeparated,
            r: null,
            radius: null,
            referrerPolicy: null,
            refX: null,
            refY: null,
            rel: f.commaOrSpaceSeparated,
            rev: f.commaOrSpaceSeparated,
            renderingIntent: null,
            repeatCount: null,
            repeatDur: null,
            requiredExtensions: f.commaOrSpaceSeparated,
            requiredFeatures: f.commaOrSpaceSeparated,
            requiredFonts: f.commaOrSpaceSeparated,
            requiredFormats: f.commaOrSpaceSeparated,
            resource: null,
            restart: null,
            result: null,
            rotate: null,
            rx: null,
            ry: null,
            scale: null,
            seed: null,
            shapeRendering: null,
            side: null,
            slope: null,
            snapshotTime: null,
            specularConstant: f.number,
            specularExponent: f.number,
            spreadMethod: null,
            spacing: null,
            startOffset: null,
            stdDeviation: null,
            stemh: null,
            stemv: null,
            stitchTiles: null,
            stopColor: null,
            stopOpacity: null,
            strikethroughPosition: f.number,
            strikethroughThickness: f.number,
            string: null,
            stroke: null,
            strokeDashArray: f.commaOrSpaceSeparated,
            strokeDashOffset: null,
            strokeLineCap: null,
            strokeLineJoin: null,
            strokeMiterLimit: f.number,
            strokeOpacity: f.number,
            strokeWidth: null,
            style: null,
            surfaceScale: f.number,
            syncBehavior: null,
            syncBehaviorDefault: null,
            syncMaster: null,
            syncTolerance: null,
            syncToleranceDefault: null,
            systemLanguage: f.commaOrSpaceSeparated,
            tabIndex: f.number,
            tableValues: null,
            target: null,
            targetX: f.number,
            targetY: f.number,
            textAnchor: null,
            textDecoration: null,
            textRendering: null,
            textLength: null,
            timelineBegin: null,
            title: null,
            transformBehavior: null,
            type: null,
            typeOf: f.commaOrSpaceSeparated,
            to: null,
            transform: null,
            transformOrigin: null,
            u1: null,
            u2: null,
            underlinePosition: f.number,
            underlineThickness: f.number,
            unicode: null,
            unicodeBidi: null,
            unicodeRange: null,
            unitsPerEm: f.number,
            values: null,
            vAlphabetic: f.number,
            vMathematical: f.number,
            vectorEffect: null,
            vHanging: f.number,
            vIdeographic: f.number,
            version: null,
            vertAdvY: f.number,
            vertOriginX: f.number,
            vertOriginY: f.number,
            viewBox: null,
            viewTarget: null,
            visibility: null,
            width: null,
            widths: null,
            wordSpacing: null,
            writingMode: null,
            x: null,
            x1: null,
            x2: null,
            xChannelSelector: null,
            xHeight: f.number,
            y: null,
            y1: null,
            y2: null,
            yChannelSelector: null,
            z: null,
            zoomAndPan: null,
          },
        }),
        T = a([u, c, h, m, g], "html"),
        A = a([u, c, h, m, E], "svg");
    },
    6103: function (e, t, r) {
      "use strict";
      r.d(t, {
        s: function () {
          return c;
        },
      });
      var n = r(3859),
        a = r(5729),
        i = r(9255);
      let o = /^data[-\w.:]+$/i,
        s = /-[a-z]/g,
        l = /[A-Z]/g;
      function c(e, t) {
        let r = (0, n.F)(t),
          c = t,
          d = i.k;
        if (r in e.normal) return e.property[e.normal[r]];
        if (r.length > 4 && "data" === r.slice(0, 4) && o.test(t)) {
          if ("-" === t.charAt(4)) {
            let e = t.slice(5).replace(s, p);
            c = "data" + e.charAt(0).toUpperCase() + e.slice(1);
          } else {
            let e = t.slice(4);
            if (!s.test(e)) {
              let r = e.replace(l, u);
              "-" !== r.charAt(0) && (r = "-" + r), (t = "data" + r);
            }
          }
          d = a.I;
        }
        return new d(c, t);
      }
      function u(e) {
        return "-" + e.toLowerCase();
      }
      function p(e) {
        return e.charAt(1).toUpperCase();
      }
    },
    3859: function (e, t, r) {
      "use strict";
      function n(e) {
        return e.toLowerCase();
      }
      r.d(t, {
        F: function () {
          return n;
        },
      });
    },
    5729: function (e, t, r) {
      "use strict";
      r.d(t, {
        I: function () {
          return o;
        },
      });
      var n = r(9255),
        a = r(7312);
      let i = Object.keys(a);
      class o extends n.k {
        constructor(e, t, r, n) {
          var o, s;
          let l = -1;
          if ((super(e, t), n && (this.space = n), "number" == typeof r))
            for (; ++l < i.length; ) {
              let e = i[l];
              (o = i[l]), (s = (r & a[e]) === a[e]) && (this[o] = s);
            }
        }
      }
      o.prototype.defined = !0;
    },
    9255: function (e, t, r) {
      "use strict";
      r.d(t, {
        k: function () {
          return n;
        },
      });
      class n {
        constructor(e, t) {
          (this.property = e), (this.attribute = t);
        }
      }
      (n.prototype.space = null),
        (n.prototype.boolean = !1),
        (n.prototype.booleanish = !1),
        (n.prototype.overloadedBoolean = !1),
        (n.prototype.number = !1),
        (n.prototype.commaSeparated = !1),
        (n.prototype.spaceSeparated = !1),
        (n.prototype.commaOrSpaceSeparated = !1),
        (n.prototype.mustUseProperty = !1),
        (n.prototype.defined = !1);
    },
    7312: function (e, t, r) {
      "use strict";
      r.r(t),
        r.d(t, {
          boolean: function () {
            return a;
          },
          booleanish: function () {
            return i;
          },
          commaOrSpaceSeparated: function () {
            return u;
          },
          commaSeparated: function () {
            return c;
          },
          number: function () {
            return s;
          },
          overloadedBoolean: function () {
            return o;
          },
          spaceSeparated: function () {
            return l;
          },
        });
      let n = 0,
        a = p(),
        i = p(),
        o = p(),
        s = p(),
        l = p(),
        c = p(),
        u = p();
      function p() {
        return 2 ** ++n;
      }
    },
    9754: function (e, t, r) {
      "use strict";
      r.d(t, {
        U: function () {
          return t1;
        },
      });
      var n = {};
      r.r(n),
        r.d(n, {
          attentionMarkers: function () {
            return tt;
          },
          contentInitial: function () {
            return e8;
          },
          disable: function () {
            return tr;
          },
          document: function () {
            return e3;
          },
          flow: function () {
            return e6;
          },
          flowInitial: function () {
            return e4;
          },
          insideSpan: function () {
            return te;
          },
          string: function () {
            return e9;
          },
          text: function () {
            return e7;
          },
        });
      var a = r(4345),
        i = r(5668);
      let o = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,
        s = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,
        l = {};
      function c(e, t) {
        return ((t || l).jsx ? s : o).test(e);
      }
      let u = /[ \t\n\f\r]/g;
      function p(e) {
        return "" === e.replace(u, "");
      }
      var d = r(1634),
        h = r(6103);
      let f = {
        classId: "classID",
        dataType: "datatype",
        itemId: "itemID",
        strokeDashArray: "strokeDasharray",
        strokeDashOffset: "strokeDashoffset",
        strokeLineCap: "strokeLinecap",
        strokeLineJoin: "strokeLinejoin",
        strokeMiterLimit: "strokeMiterlimit",
        typeOf: "typeof",
        xLinkActuate: "xlinkActuate",
        xLinkArcRole: "xlinkArcrole",
        xLinkHref: "xlinkHref",
        xLinkRole: "xlinkRole",
        xLinkShow: "xlinkShow",
        xLinkTitle: "xlinkTitle",
        xLinkType: "xlinkType",
        xmlnsXLink: "xmlnsXlink",
      };
      var m = r(342),
        g = r(5174),
        E = g.default || g,
        T = r(3980);
      function A(e) {
        return e && "object" == typeof e
          ? "position" in e || "type" in e
            ? D(e.position)
            : "start" in e || "end" in e
            ? D(e)
            : "line" in e || "column" in e
            ? b(e)
            : ""
          : "";
      }
      function b(e) {
        return y(e && e.line) + ":" + y(e && e.column);
      }
      function D(e) {
        return b(e && e.start) + "-" + b(e && e.end);
      }
      function y(e) {
        return e && "number" == typeof e ? e : 1;
      }
      class _ extends Error {
        constructor(e, t, r) {
          super(), "string" == typeof t && ((r = t), (t = void 0));
          let n = "",
            a = {},
            i = !1;
          if (
            (t &&
              (a =
                "line" in t && "column" in t
                  ? { place: t }
                  : "start" in t && "end" in t
                  ? { place: t }
                  : "type" in t
                  ? { ancestors: [t], place: t.position }
                  : { ...t }),
            "string" == typeof e
              ? (n = e)
              : !a.cause && e && ((i = !0), (n = e.message), (a.cause = e)),
            !a.ruleId && !a.source && "string" == typeof r)
          ) {
            let e = r.indexOf(":");
            -1 === e
              ? (a.ruleId = r)
              : ((a.source = r.slice(0, e)), (a.ruleId = r.slice(e + 1)));
          }
          if (!a.place && a.ancestors && a.ancestors) {
            let e = a.ancestors[a.ancestors.length - 1];
            e && (a.place = e.position);
          }
          let o = a.place && "start" in a.place ? a.place.start : a.place;
          (this.ancestors = a.ancestors || void 0),
            (this.cause = a.cause || void 0),
            (this.column = o ? o.column : void 0),
            (this.fatal = void 0),
            this.file,
            (this.message = n),
            (this.line = o ? o.line : void 0),
            (this.name = A(a.place) || "1:1"),
            (this.place = a.place || void 0),
            (this.reason = this.message),
            (this.ruleId = a.ruleId || void 0),
            (this.source = a.source || void 0),
            (this.stack =
              i && a.cause && "string" == typeof a.cause.stack
                ? a.cause.stack
                : ""),
            this.actual,
            this.expected,
            this.note,
            this.url;
        }
      }
      (_.prototype.file = ""),
        (_.prototype.name = ""),
        (_.prototype.reason = ""),
        (_.prototype.message = ""),
        (_.prototype.stack = ""),
        (_.prototype.column = void 0),
        (_.prototype.line = void 0),
        (_.prototype.ancestors = void 0),
        (_.prototype.cause = void 0),
        (_.prototype.fatal = void 0),
        (_.prototype.place = void 0),
        (_.prototype.ruleId = void 0),
        (_.prototype.source = void 0);
      let S = {}.hasOwnProperty,
        C = new Map(),
        k = /[A-Z]/g,
        N = /-([a-z])/g,
        I = new Set(["table", "tbody", "thead", "tfoot", "tr"]),
        v = new Set(["td", "th"]),
        O = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
      function R(e, t, r) {
        return "element" === t.type
          ? (function (e, t, r) {
              let n = e.schema,
                a = n;
              "svg" === t.tagName.toLowerCase() &&
                "html" === n.space &&
                ((a = d.YP), (e.schema = a)),
                e.ancestors.push(t);
              let o = P(e, t.tagName, !1),
                s = (function (e, t) {
                  let r, n;
                  let a = {};
                  for (n in t.properties)
                    if ("children" !== n && S.call(t.properties, n)) {
                      let o = (function (e, t, r) {
                        let n = (0, h.s)(e.schema, t);
                        if (
                          !(
                            null == r ||
                            ("number" == typeof r && Number.isNaN(r))
                          )
                        ) {
                          if (
                            (Array.isArray(r) &&
                              (r = n.commaSeparated
                                ? (0, i.P)(r)
                                : (0, m.P)(r)),
                            "style" === n.property)
                          ) {
                            let t =
                              "object" == typeof r
                                ? r
                                : (function (e, t) {
                                    let r = {};
                                    try {
                                      E(t, function (e, t) {
                                        let n = e;
                                        "--" !== n.slice(0, 2) &&
                                          ("-ms-" === n.slice(0, 4) &&
                                            (n = "ms-" + n.slice(4)),
                                          (n = n.replace(N, B))),
                                          (r[n] = t);
                                      });
                                    } catch (t) {
                                      if (!e.ignoreInvalidStyle) {
                                        let r = new _(
                                          "Cannot parse `style` attribute",
                                          {
                                            ancestors: e.ancestors,
                                            cause: t,
                                            ruleId: "style",
                                            source: "hast-util-to-jsx-runtime",
                                          }
                                        );
                                        throw (
                                          ((r.file = e.filePath || void 0),
                                          (r.url =
                                            O +
                                            "#cannot-parse-style-attribute"),
                                          r)
                                        );
                                      }
                                    }
                                    return r;
                                  })(e, String(r));
                            return (
                              "css" === e.stylePropertyNameCase &&
                                (t = (function (e) {
                                  let t;
                                  let r = {};
                                  for (t in e)
                                    S.call(e, t) &&
                                      (r[
                                        (function (e) {
                                          let t = e.replace(k, F);
                                          return (
                                            "ms-" === t.slice(0, 3) &&
                                              (t = "-" + t),
                                            t
                                          );
                                        })(t)
                                      ] = e[t]);
                                  return r;
                                })(t)),
                              ["style", t]
                            );
                          }
                          return [
                            "react" === e.elementAttributeNameCase && n.space
                              ? f[n.property] || n.property
                              : n.attribute,
                            r,
                          ];
                        }
                      })(e, n, t.properties[n]);
                      if (o) {
                        let [n, i] = o;
                        e.tableCellAlignToStyle &&
                        "align" === n &&
                        "string" == typeof i &&
                        v.has(t.tagName)
                          ? (r = i)
                          : (a[n] = i);
                      }
                    }
                  return (
                    r &&
                      ((a.style || (a.style = {}))[
                        "css" === e.stylePropertyNameCase
                          ? "text-align"
                          : "textAlign"
                      ] = r),
                    a
                  );
                })(e, t),
                l = w(e, t);
              return (
                I.has(t.tagName) &&
                  (l = l.filter(function (e) {
                    return (
                      "string" != typeof e ||
                      !("object" == typeof e
                        ? "text" === e.type && p(e.value)
                        : p(e))
                    );
                  })),
                L(e, s, o, t),
                x(s, l),
                e.ancestors.pop(),
                (e.schema = n),
                e.create(t, o, s, r)
              );
            })(e, t, r)
          : "mdxFlowExpression" === t.type || "mdxTextExpression" === t.type
          ? (function (e, t) {
              if (t.data && t.data.estree && e.evaluater) {
                let r = t.data.estree.body[0];
                return (
                  (0, a.ok)("ExpressionStatement" === r.type),
                  e.evaluater.evaluateExpression(r.expression)
                );
              }
              M(e, t.position);
            })(e, t)
          : "mdxJsxFlowElement" === t.type || "mdxJsxTextElement" === t.type
          ? (function (e, t, r) {
              let n = e.schema,
                i = n;
              "svg" === t.name &&
                "html" === n.space &&
                ((i = d.YP), (e.schema = i)),
                e.ancestors.push(t);
              let o = null === t.name ? e.Fragment : P(e, t.name, !0),
                s = (function (e, t) {
                  let r = {};
                  for (let n of t.attributes)
                    if ("mdxJsxExpressionAttribute" === n.type) {
                      if (n.data && n.data.estree && e.evaluater) {
                        let t = n.data.estree.body[0];
                        (0, a.ok)("ExpressionStatement" === t.type);
                        let i = t.expression;
                        (0, a.ok)("ObjectExpression" === i.type);
                        let o = i.properties[0];
                        (0, a.ok)("SpreadElement" === o.type),
                          Object.assign(
                            r,
                            e.evaluater.evaluateExpression(o.argument)
                          );
                      } else M(e, t.position);
                    } else {
                      let i;
                      let o = n.name;
                      if (n.value && "object" == typeof n.value) {
                        if (
                          n.value.data &&
                          n.value.data.estree &&
                          e.evaluater
                        ) {
                          let t = n.value.data.estree.body[0];
                          (0, a.ok)("ExpressionStatement" === t.type),
                            (i = e.evaluater.evaluateExpression(t.expression));
                        } else M(e, t.position);
                      } else i = null === n.value || n.value;
                      r[o] = i;
                    }
                  return r;
                })(e, t),
                l = w(e, t);
              return (
                L(e, s, o, t),
                x(s, l),
                e.ancestors.pop(),
                (e.schema = n),
                e.create(t, o, s, r)
              );
            })(e, t, r)
          : "mdxjsEsm" === t.type
          ? (function (e, t) {
              if (t.data && t.data.estree && e.evaluater)
                return e.evaluater.evaluateProgram(t.data.estree);
              M(e, t.position);
            })(e, t)
          : "root" === t.type
          ? (function (e, t, r) {
              let n = {};
              return x(n, w(e, t)), e.create(t, e.Fragment, n, r);
            })(e, t, r)
          : "text" === t.type
          ? t.value
          : void 0;
      }
      function L(e, t, r, n) {
        "string" != typeof r && r !== e.Fragment && e.passNode && (t.node = n);
      }
      function x(e, t) {
        if (t.length > 0) {
          let r = t.length > 1 ? t : t[0];
          r && (e.children = r);
        }
      }
      function w(e, t) {
        let r = [],
          n = -1,
          a = e.passKeys ? new Map() : C;
        for (; ++n < t.children.length; ) {
          let i;
          let o = t.children[n];
          if (e.passKeys) {
            let e =
              "element" === o.type
                ? o.tagName
                : "mdxJsxFlowElement" === o.type ||
                  "mdxJsxTextElement" === o.type
                ? o.name
                : void 0;
            if (e) {
              let t = a.get(e) || 0;
              (i = e + "-" + t), a.set(e, t + 1);
            }
          }
          let s = R(e, o, i);
          void 0 !== s && r.push(s);
        }
        return r;
      }
      function P(e, t, r) {
        let n;
        if (r) {
          if (t.includes(".")) {
            let e;
            let r = t.split("."),
              i = -1;
            for (; ++i < r.length; ) {
              let t = c(r[i])
                ? { type: "Identifier", name: r[i] }
                : { type: "Literal", value: r[i] };
              e = e
                ? {
                    type: "MemberExpression",
                    object: e,
                    property: t,
                    computed: !!(i && "Literal" === t.type),
                    optional: !1,
                  }
                : t;
            }
            (0, a.ok)(e, "always a result"), (n = e);
          } else
            n =
              c(t) && !/^[a-z]/.test(t)
                ? { type: "Identifier", name: t }
                : { type: "Literal", value: t };
        } else n = { type: "Literal", value: t };
        if ("Literal" === n.type) {
          let t = n.value;
          return S.call(e.components, t) ? e.components[t] : t;
        }
        if (e.evaluater) return e.evaluater.evaluateExpression(n);
        M(e);
      }
      function M(e, t) {
        let r = new _("Cannot handle MDX estrees without `createEvaluater`", {
          ancestors: e.ancestors,
          place: t,
          ruleId: "mdx-estree",
          source: "hast-util-to-jsx-runtime",
        });
        throw (
          ((r.file = e.filePath || void 0),
          (r.url = O + "#cannot-handle-mdx-estrees-without-createevaluater"),
          r)
        );
      }
      function B(e, t) {
        return t.toUpperCase();
      }
      function F(e) {
        return "-" + e.toLowerCase();
      }
      let U = {
        action: ["form"],
        cite: ["blockquote", "del", "ins", "q"],
        data: ["object"],
        formAction: ["button", "input"],
        href: ["a", "area", "base", "link"],
        icon: ["menuitem"],
        itemId: null,
        manifest: ["html"],
        ping: ["a", "area"],
        poster: ["video"],
        src: [
          "audio",
          "embed",
          "iframe",
          "img",
          "input",
          "script",
          "source",
          "track",
          "video",
        ],
      };
      var H = r(5893);
      let q = {};
      function G(e, t, r) {
        if (e && "object" == typeof e) {
          if ("value" in e) return "html" !== e.type || r ? e.value : "";
          if (t && "alt" in e && e.alt) return e.alt;
          if ("children" in e) return Y(e.children, t, r);
        }
        return Array.isArray(e) ? Y(e, t, r) : "";
      }
      function Y(e, t, r) {
        let n = [],
          a = -1;
        for (; ++a < e.length; ) n[a] = G(e[a], t, r);
        return n.join("");
      }
      function V(e, t, r, n) {
        let a;
        let i = e.length,
          o = 0;
        if (
          ((t = t < 0 ? (-t > i ? 0 : i + t) : t > i ? i : t),
          (r = r > 0 ? r : 0),
          n.length < 1e4)
        )
          (a = Array.from(n)).unshift(t, r), e.splice(...a);
        else
          for (r && e.splice(t, r); o < n.length; )
            (a = n.slice(o, o + 1e4)).unshift(t, 0),
              e.splice(...a),
              (o += 1e4),
              (t += 1e4);
      }
      function z(e, t) {
        return e.length > 0 ? (V(e, e.length, 0, t), e) : t;
      }
      class j {
        constructor(e) {
          (this.left = e ? [...e] : []), (this.right = []);
        }
        get(e) {
          if (e < 0 || e >= this.left.length + this.right.length)
            throw RangeError(
              "Cannot access index `" +
                e +
                "` in a splice buffer of size `" +
                (this.left.length + this.right.length) +
                "`"
            );
          return e < this.left.length
            ? this.left[e]
            : this.right[this.right.length - e + this.left.length - 1];
        }
        get length() {
          return this.left.length + this.right.length;
        }
        shift() {
          return this.setCursor(0), this.right.pop();
        }
        slice(e, t) {
          let r = null == t ? Number.POSITIVE_INFINITY : t;
          return r < this.left.length
            ? this.left.slice(e, r)
            : e > this.left.length
            ? this.right
                .slice(
                  this.right.length - r + this.left.length,
                  this.right.length - e + this.left.length
                )
                .reverse()
            : this.left
                .slice(e)
                .concat(
                  this.right
                    .slice(this.right.length - r + this.left.length)
                    .reverse()
                );
        }
        splice(e, t, r) {
          this.setCursor(Math.trunc(e));
          let n = this.right.splice(
            this.right.length - (t || 0),
            Number.POSITIVE_INFINITY
          );
          return r && W(this.left, r), n.reverse();
        }
        pop() {
          return this.setCursor(Number.POSITIVE_INFINITY), this.left.pop();
        }
        push(e) {
          this.setCursor(Number.POSITIVE_INFINITY), this.left.push(e);
        }
        pushMany(e) {
          this.setCursor(Number.POSITIVE_INFINITY), W(this.left, e);
        }
        unshift(e) {
          this.setCursor(0), this.right.push(e);
        }
        unshiftMany(e) {
          this.setCursor(0), W(this.right, e.reverse());
        }
        setCursor(e) {
          if (
            e !== this.left.length &&
            (!(e > this.left.length) || 0 !== this.right.length) &&
            (!(e < 0) || 0 !== this.left.length)
          ) {
            if (e < this.left.length) {
              let t = this.left.splice(e, Number.POSITIVE_INFINITY);
              W(this.right, t.reverse());
            } else {
              let t = this.right.splice(
                this.left.length + this.right.length - e,
                Number.POSITIVE_INFINITY
              );
              W(this.left, t.reverse());
            }
          }
        }
      }
      function W(e, t) {
        let r = 0;
        if (t.length < 1e4) e.push(...t);
        else for (; r < t.length; ) e.push(...t.slice(r, r + 1e4)), (r += 1e4);
      }
      function Q(e) {
        let t, r, n, a, i, o, s;
        let l = {},
          c = -1,
          u = new j(e);
        for (; ++c < u.length; ) {
          for (; c in l; ) c = l[c];
          if (
            ((t = u.get(c)),
            c &&
              "chunkFlow" === t[1].type &&
              "listItemPrefix" === u.get(c - 1)[1].type &&
              ((n = 0) < (o = t[1]._tokenizer.events).length &&
                "lineEndingBlank" === o[n][1].type &&
                (n += 2),
              n < o.length && "content" === o[n][1].type))
          )
            for (; ++n < o.length && "content" !== o[n][1].type; )
              "chunkText" === o[n][1].type &&
                ((o[n][1]._isInFirstContentOfListItem = !0), n++);
          if ("enter" === t[0])
            t[1].contentType &&
              (Object.assign(
                l,
                (function (e, t) {
                  let r, n;
                  let a = e.get(t)[1],
                    i = e.get(t)[2],
                    o = t - 1,
                    s = [],
                    l = a._tokenizer || i.parser[a.contentType](a.start),
                    c = l.events,
                    u = [],
                    p = {},
                    d = -1,
                    h = a,
                    f = 0,
                    m = 0,
                    g = [0];
                  for (; h; ) {
                    for (; e.get(++o)[1] !== h; );
                    s.push(o),
                      !h._tokenizer &&
                        ((r = i.sliceStream(h)),
                        h.next || r.push(null),
                        n && l.defineSkip(h.start),
                        h._isInFirstContentOfListItem &&
                          (l._gfmTasklistFirstContentOfListItem = !0),
                        l.write(r),
                        h._isInFirstContentOfListItem &&
                          (l._gfmTasklistFirstContentOfListItem = void 0)),
                      (n = h),
                      (h = h.next);
                  }
                  for (h = a; ++d < c.length; )
                    "exit" === c[d][0] &&
                      "enter" === c[d - 1][0] &&
                      c[d][1].type === c[d - 1][1].type &&
                      c[d][1].start.line !== c[d][1].end.line &&
                      ((m = d + 1),
                      g.push(m),
                      (h._tokenizer = void 0),
                      (h.previous = void 0),
                      (h = h.next));
                  for (
                    l.events = [],
                      h
                        ? ((h._tokenizer = void 0), (h.previous = void 0))
                        : g.pop(),
                      d = g.length;
                    d--;

                  ) {
                    let t = c.slice(g[d], g[d + 1]),
                      r = s.pop();
                    u.push([r, r + t.length - 1]), e.splice(r, 2, t);
                  }
                  for (u.reverse(), d = -1; ++d < u.length; )
                    (p[f + u[d][0]] = f + u[d][1]),
                      (f += u[d][1] - u[d][0] - 1);
                  return p;
                })(u, c)
              ),
              (c = l[c]),
              (s = !0));
          else if (t[1]._container) {
            for (n = c, r = void 0; n--; )
              if (
                "lineEnding" === (a = u.get(n))[1].type ||
                "lineEndingBlank" === a[1].type
              )
                "enter" === a[0] &&
                  (r && (u.get(r)[1].type = "lineEndingBlank"),
                  (a[1].type = "lineEnding"),
                  (r = n));
              else if ("linePrefix" === a[1].type);
              else break;
            r &&
              ((t[1].end = { ...u.get(r)[1].start }),
              (i = u.slice(r, c)).unshift(t),
              u.splice(r, c - r + 1, i));
          }
        }
        return V(e, 0, Number.POSITIVE_INFINITY, u.slice(0)), !s;
      }
      let K = {}.hasOwnProperty,
        X = el(/[A-Za-z]/),
        $ = el(/[\dA-Za-z]/),
        Z = el(/[#-'*+\--9=?A-Z^-~]/);
      function J(e) {
        return null !== e && (e < 32 || 127 === e);
      }
      let ee = el(/\d/),
        et = el(/[\dA-Fa-f]/),
        er = el(/[!-/:-@[-`{-~]/);
      function en(e) {
        return null !== e && e < -2;
      }
      function ea(e) {
        return null !== e && (e < 0 || 32 === e);
      }
      function ei(e) {
        return -2 === e || -1 === e || 32 === e;
      }
      let eo = el(/\p{P}|\p{S}/u),
        es = el(/\s/);
      function el(e) {
        return function (t) {
          return null !== t && t > -1 && e.test(String.fromCharCode(t));
        };
      }
      function ec(e, t, r, n) {
        let a = n ? n - 1 : Number.POSITIVE_INFINITY,
          i = 0;
        return function (n) {
          return ei(n)
            ? (e.enter(r),
              (function n(o) {
                return ei(o) && i++ < a ? (e.consume(o), n) : (e.exit(r), t(o));
              })(n))
            : t(n);
        };
      }
      let eu = {
          tokenize: function (e) {
            let t;
            let r = e.attempt(
              this.parser.constructs.contentInitial,
              function (t) {
                if (null === t) {
                  e.consume(t);
                  return;
                }
                return (
                  e.enter("lineEnding"),
                  e.consume(t),
                  e.exit("lineEnding"),
                  ec(e, r, "linePrefix")
                );
              },
              function (r) {
                return (
                  e.enter("paragraph"),
                  (function r(n) {
                    let a = e.enter("chunkText", {
                      contentType: "text",
                      previous: t,
                    });
                    return (
                      t && (t.next = a),
                      (t = a),
                      (function t(n) {
                        if (null === n) {
                          e.exit("chunkText"),
                            e.exit("paragraph"),
                            e.consume(n);
                          return;
                        }
                        return en(n)
                          ? (e.consume(n), e.exit("chunkText"), r)
                          : (e.consume(n), t);
                      })(n)
                    );
                  })(r)
                );
              }
            );
            return r;
          },
        },
        ep = {
          tokenize: function (e) {
            let t, r, n;
            let a = this,
              i = [],
              o = 0;
            return s;
            function s(t) {
              if (o < i.length) {
                let r = i[o];
                return (
                  (a.containerState = r[1]),
                  e.attempt(r[0].continuation, l, c)(t)
                );
              }
              return c(t);
            }
            function l(e) {
              if ((o++, a.containerState._closeFlow)) {
                let r;
                (a.containerState._closeFlow = void 0), t && E();
                let n = a.events.length,
                  i = n;
                for (; i--; )
                  if (
                    "exit" === a.events[i][0] &&
                    "chunkFlow" === a.events[i][1].type
                  ) {
                    r = a.events[i][1].end;
                    break;
                  }
                g(o);
                let s = n;
                for (; s < a.events.length; )
                  (a.events[s][1].end = { ...r }), s++;
                return (
                  V(a.events, i + 1, 0, a.events.slice(n)),
                  (a.events.length = s),
                  c(e)
                );
              }
              return s(e);
            }
            function c(r) {
              if (o === i.length) {
                if (!t) return d(r);
                if (t.currentConstruct && t.currentConstruct.concrete)
                  return f(r);
                a.interrupt = !!(
                  t.currentConstruct && !t._gfmTableDynamicInterruptHack
                );
              }
              return (a.containerState = {}), e.check(ed, u, p)(r);
            }
            function u(e) {
              return t && E(), g(o), d(e);
            }
            function p(e) {
              return (
                (a.parser.lazy[a.now().line] = o !== i.length),
                (n = a.now().offset),
                f(e)
              );
            }
            function d(t) {
              return (a.containerState = {}), e.attempt(ed, h, f)(t);
            }
            function h(e) {
              return o++, i.push([a.currentConstruct, a.containerState]), d(e);
            }
            function f(n) {
              if (null === n) {
                t && E(), g(0), e.consume(n);
                return;
              }
              return (
                (t = t || a.parser.flow(a.now())),
                e.enter("chunkFlow", {
                  _tokenizer: t,
                  contentType: "flow",
                  previous: r,
                }),
                (function t(r) {
                  if (null === r) {
                    m(e.exit("chunkFlow"), !0), g(0), e.consume(r);
                    return;
                  }
                  return en(r)
                    ? (e.consume(r),
                      m(e.exit("chunkFlow")),
                      (o = 0),
                      (a.interrupt = void 0),
                      s)
                    : (e.consume(r), t);
                })(n)
              );
            }
            function m(e, i) {
              let s = a.sliceStream(e);
              if (
                (i && s.push(null),
                (e.previous = r),
                r && (r.next = e),
                (r = e),
                t.defineSkip(e.start),
                t.write(s),
                a.parser.lazy[e.start.line])
              ) {
                let e,
                  r,
                  i = t.events.length;
                for (; i--; )
                  if (
                    t.events[i][1].start.offset < n &&
                    (!t.events[i][1].end || t.events[i][1].end.offset > n)
                  )
                    return;
                let s = a.events.length,
                  l = s;
                for (; l--; )
                  if (
                    "exit" === a.events[l][0] &&
                    "chunkFlow" === a.events[l][1].type
                  ) {
                    if (e) {
                      r = a.events[l][1].end;
                      break;
                    }
                    e = !0;
                  }
                for (g(o), i = s; i < a.events.length; )
                  (a.events[i][1].end = { ...r }), i++;
                V(a.events, l + 1, 0, a.events.slice(s)), (a.events.length = i);
              }
            }
            function g(t) {
              let r = i.length;
              for (; r-- > t; ) {
                let t = i[r];
                (a.containerState = t[1]), t[0].exit.call(a, e);
              }
              i.length = t;
            }
            function E() {
              t.write([null]),
                (r = void 0),
                (t = void 0),
                (a.containerState._closeFlow = void 0);
            }
          },
        },
        ed = {
          tokenize: function (e, t, r) {
            return ec(
              e,
              e.attempt(this.parser.constructs.document, t, r),
              "linePrefix",
              this.parser.constructs.disable.null.includes("codeIndented")
                ? void 0
                : 4
            );
          },
        },
        eh = {
          partial: !0,
          tokenize: function (e, t, r) {
            return function (t) {
              return ei(t) ? ec(e, n, "linePrefix")(t) : n(t);
            };
            function n(e) {
              return null === e || en(e) ? t(e) : r(e);
            }
          },
        },
        ef = {
          resolve: function (e) {
            return Q(e), e;
          },
          tokenize: function (e, t) {
            let r;
            return function (t) {
              return (
                e.enter("content"),
                (r = e.enter("chunkContent", { contentType: "content" })),
                n(t)
              );
            };
            function n(t) {
              return null === t
                ? a(t)
                : en(t)
                ? e.check(em, i, a)(t)
                : (e.consume(t), n);
            }
            function a(r) {
              return e.exit("chunkContent"), e.exit("content"), t(r);
            }
            function i(t) {
              return (
                e.consume(t),
                e.exit("chunkContent"),
                (r.next = e.enter("chunkContent", {
                  contentType: "content",
                  previous: r,
                })),
                (r = r.next),
                n
              );
            }
          },
        },
        em = {
          partial: !0,
          tokenize: function (e, t, r) {
            let n = this;
            return function (t) {
              return (
                e.exit("chunkContent"),
                e.enter("lineEnding"),
                e.consume(t),
                e.exit("lineEnding"),
                ec(e, a, "linePrefix")
              );
            };
            function a(a) {
              if (null === a || en(a)) return r(a);
              let i = n.events[n.events.length - 1];
              return !n.parser.constructs.disable.null.includes(
                "codeIndented"
              ) &&
                i &&
                "linePrefix" === i[1].type &&
                i[2].sliceSerialize(i[1], !0).length >= 4
                ? t(a)
                : e.interrupt(n.parser.constructs.flow, r, t)(a);
            }
          },
        },
        eg = {
          tokenize: function (e) {
            let t = this,
              r = e.attempt(
                eh,
                function (n) {
                  if (null === n) {
                    e.consume(n);
                    return;
                  }
                  return (
                    e.enter("lineEndingBlank"),
                    e.consume(n),
                    e.exit("lineEndingBlank"),
                    (t.currentConstruct = void 0),
                    r
                  );
                },
                e.attempt(
                  this.parser.constructs.flowInitial,
                  n,
                  ec(
                    e,
                    e.attempt(this.parser.constructs.flow, n, e.attempt(ef, n)),
                    "linePrefix"
                  )
                )
              );
            return r;
            function n(n) {
              if (null === n) {
                e.consume(n);
                return;
              }
              return (
                e.enter("lineEnding"),
                e.consume(n),
                e.exit("lineEnding"),
                (t.currentConstruct = void 0),
                r
              );
            }
          },
        },
        eE = { resolveAll: eD() },
        eT = eb("string"),
        eA = eb("text");
      function eb(e) {
        return {
          resolveAll: eD("text" === e ? ey : void 0),
          tokenize: function (t) {
            let r = this,
              n = this.parser.constructs[e],
              a = t.attempt(n, i, o);
            return i;
            function i(e) {
              return l(e) ? a(e) : o(e);
            }
            function o(e) {
              if (null === e) {
                t.consume(e);
                return;
              }
              return t.enter("data"), t.consume(e), s;
            }
            function s(e) {
              return l(e) ? (t.exit("data"), a(e)) : (t.consume(e), s);
            }
            function l(e) {
              if (null === e) return !0;
              let t = n[e],
                a = -1;
              if (t)
                for (; ++a < t.length; ) {
                  let e = t[a];
                  if (!e.previous || e.previous.call(r, r.previous)) return !0;
                }
              return !1;
            }
          },
        };
      }
      function eD(e) {
        return function (t, r) {
          let n,
            a = -1;
          for (; ++a <= t.length; )
            void 0 === n
              ? t[a] && "data" === t[a][1].type && ((n = a), a++)
              : (t[a] && "data" === t[a][1].type) ||
                (a !== n + 2 &&
                  ((t[n][1].end = t[a - 1][1].end),
                  t.splice(n + 2, a - n - 2),
                  (a = n + 2)),
                (n = void 0));
          return e ? e(t, r) : t;
        };
      }
      function ey(e, t) {
        let r = 0;
        for (; ++r <= e.length; )
          if (
            (r === e.length || "lineEnding" === e[r][1].type) &&
            "data" === e[r - 1][1].type
          ) {
            let n;
            let a = e[r - 1][1],
              i = t.sliceStream(a),
              o = i.length,
              s = -1,
              l = 0;
            for (; o--; ) {
              let e = i[o];
              if ("string" == typeof e) {
                for (s = e.length; 32 === e.charCodeAt(s - 1); ) l++, s--;
                if (s) break;
                s = -1;
              } else if (-2 === e) (n = !0), l++;
              else if (-1 === e);
              else {
                o++;
                break;
              }
            }
            if (l) {
              let i = {
                type:
                  r === e.length || n || l < 2
                    ? "lineSuffix"
                    : "hardBreakTrailing",
                start: {
                  _bufferIndex: o ? s : a.start._bufferIndex + s,
                  _index: a.start._index + o,
                  line: a.end.line,
                  column: a.end.column - l,
                  offset: a.end.offset - l,
                },
                end: { ...a.end },
              };
              (a.end = { ...i.start }),
                a.start.offset === a.end.offset
                  ? Object.assign(a, i)
                  : (e.splice(r, 0, ["enter", i, t], ["exit", i, t]), (r += 2));
            }
            r++;
          }
        return e;
      }
      let e_ = {
          name: "thematicBreak",
          tokenize: function (e, t, r) {
            let n,
              a = 0;
            return function (i) {
              return (
                e.enter("thematicBreak"),
                (n = i),
                (function i(o) {
                  return o === n
                    ? (e.enter("thematicBreakSequence"),
                      (function t(r) {
                        return r === n
                          ? (e.consume(r), a++, t)
                          : (e.exit("thematicBreakSequence"),
                            ei(r) ? ec(e, i, "whitespace")(r) : i(r));
                      })(o))
                    : a >= 3 && (null === o || en(o))
                    ? (e.exit("thematicBreak"), t(o))
                    : r(o);
                })(i)
              );
            };
          },
        },
        eS = {
          continuation: {
            tokenize: function (e, t, r) {
              let n = this;
              return (
                (n.containerState._closeFlow = void 0),
                e.check(
                  eh,
                  function (r) {
                    return (
                      (n.containerState.furtherBlankLines =
                        n.containerState.furtherBlankLines ||
                        n.containerState.initialBlankLine),
                      ec(e, t, "listItemIndent", n.containerState.size + 1)(r)
                    );
                  },
                  function (r) {
                    return n.containerState.furtherBlankLines || !ei(r)
                      ? ((n.containerState.furtherBlankLines = void 0),
                        (n.containerState.initialBlankLine = void 0),
                        a(r))
                      : ((n.containerState.furtherBlankLines = void 0),
                        (n.containerState.initialBlankLine = void 0),
                        e.attempt(ek, t, a)(r));
                  }
                )
              );
              function a(a) {
                return (
                  (n.containerState._closeFlow = !0),
                  (n.interrupt = void 0),
                  ec(
                    e,
                    e.attempt(eS, t, r),
                    "linePrefix",
                    n.parser.constructs.disable.null.includes("codeIndented")
                      ? void 0
                      : 4
                  )(a)
                );
              }
            },
          },
          exit: function (e) {
            e.exit(this.containerState.type);
          },
          name: "list",
          tokenize: function (e, t, r) {
            let n = this,
              a = n.events[n.events.length - 1],
              i =
                a && "linePrefix" === a[1].type
                  ? a[2].sliceSerialize(a[1], !0).length
                  : 0,
              o = 0;
            return function (t) {
              let a =
                n.containerState.type ||
                (42 === t || 43 === t || 45 === t
                  ? "listUnordered"
                  : "listOrdered");
              if (
                "listUnordered" === a
                  ? !n.containerState.marker || t === n.containerState.marker
                  : ee(t)
              ) {
                if (
                  (n.containerState.type ||
                    ((n.containerState.type = a),
                    e.enter(a, { _container: !0 })),
                  "listUnordered" === a)
                )
                  return (
                    e.enter("listItemPrefix"),
                    42 === t || 45 === t ? e.check(e_, r, s)(t) : s(t)
                  );
                if (!n.interrupt || 49 === t)
                  return (
                    e.enter("listItemPrefix"),
                    e.enter("listItemValue"),
                    (function t(a) {
                      return ee(a) && ++o < 10
                        ? (e.consume(a), t)
                        : (!n.interrupt || o < 2) &&
                          (n.containerState.marker
                            ? a === n.containerState.marker
                            : 41 === a || 46 === a)
                        ? (e.exit("listItemValue"), s(a))
                        : r(a);
                    })(t)
                  );
              }
              return r(t);
            };
            function s(t) {
              return (
                e.enter("listItemMarker"),
                e.consume(t),
                e.exit("listItemMarker"),
                (n.containerState.marker = n.containerState.marker || t),
                e.check(eh, n.interrupt ? r : l, e.attempt(eC, u, c))
              );
            }
            function l(e) {
              return (n.containerState.initialBlankLine = !0), i++, u(e);
            }
            function c(t) {
              return ei(t)
                ? (e.enter("listItemPrefixWhitespace"),
                  e.consume(t),
                  e.exit("listItemPrefixWhitespace"),
                  u)
                : r(t);
            }
            function u(r) {
              return (
                (n.containerState.size =
                  i + n.sliceSerialize(e.exit("listItemPrefix"), !0).length),
                t(r)
              );
            }
          },
        },
        eC = {
          partial: !0,
          tokenize: function (e, t, r) {
            let n = this;
            return ec(
              e,
              function (e) {
                let a = n.events[n.events.length - 1];
                return !ei(e) && a && "listItemPrefixWhitespace" === a[1].type
                  ? t(e)
                  : r(e);
              },
              "listItemPrefixWhitespace",
              n.parser.constructs.disable.null.includes("codeIndented")
                ? void 0
                : 5
            );
          },
        },
        ek = {
          partial: !0,
          tokenize: function (e, t, r) {
            let n = this;
            return ec(
              e,
              function (e) {
                let a = n.events[n.events.length - 1];
                return a &&
                  "listItemIndent" === a[1].type &&
                  a[2].sliceSerialize(a[1], !0).length === n.containerState.size
                  ? t(e)
                  : r(e);
              },
              "listItemIndent",
              n.containerState.size + 1
            );
          },
        },
        eN = {
          continuation: {
            tokenize: function (e, t, r) {
              let n = this;
              return function (t) {
                return ei(t)
                  ? ec(
                      e,
                      a,
                      "linePrefix",
                      n.parser.constructs.disable.null.includes("codeIndented")
                        ? void 0
                        : 4
                    )(t)
                  : a(t);
              };
              function a(n) {
                return e.attempt(eN, t, r)(n);
              }
            },
          },
          exit: function (e) {
            e.exit("blockQuote");
          },
          name: "blockQuote",
          tokenize: function (e, t, r) {
            let n = this;
            return function (t) {
              if (62 === t) {
                let r = n.containerState;
                return (
                  r.open ||
                    (e.enter("blockQuote", { _container: !0 }), (r.open = !0)),
                  e.enter("blockQuotePrefix"),
                  e.enter("blockQuoteMarker"),
                  e.consume(t),
                  e.exit("blockQuoteMarker"),
                  a
                );
              }
              return r(t);
            };
            function a(r) {
              return ei(r)
                ? (e.enter("blockQuotePrefixWhitespace"),
                  e.consume(r),
                  e.exit("blockQuotePrefixWhitespace"),
                  e.exit("blockQuotePrefix"),
                  t)
                : (e.exit("blockQuotePrefix"), t(r));
            }
          },
        };
      function eI(e, t, r, n, a, i, o, s, l) {
        let c = l || Number.POSITIVE_INFINITY,
          u = 0;
        return function (t) {
          return 60 === t
            ? (e.enter(n), e.enter(a), e.enter(i), e.consume(t), e.exit(i), p)
            : null === t || 32 === t || 41 === t || J(t)
            ? r(t)
            : (e.enter(n),
              e.enter(o),
              e.enter(s),
              e.enter("chunkString", { contentType: "string" }),
              f(t));
        };
        function p(r) {
          return 62 === r
            ? (e.enter(i), e.consume(r), e.exit(i), e.exit(a), e.exit(n), t)
            : (e.enter(s),
              e.enter("chunkString", { contentType: "string" }),
              d(r));
        }
        function d(t) {
          return 62 === t
            ? (e.exit("chunkString"), e.exit(s), p(t))
            : null === t || 60 === t || en(t)
            ? r(t)
            : (e.consume(t), 92 === t ? h : d);
        }
        function h(t) {
          return 60 === t || 62 === t || 92 === t ? (e.consume(t), d) : d(t);
        }
        function f(a) {
          return !u && (null === a || 41 === a || ea(a))
            ? (e.exit("chunkString"), e.exit(s), e.exit(o), e.exit(n), t(a))
            : u < c && 40 === a
            ? (e.consume(a), u++, f)
            : 41 === a
            ? (e.consume(a), u--, f)
            : null === a || 32 === a || 40 === a || J(a)
            ? r(a)
            : (e.consume(a), 92 === a ? m : f);
        }
        function m(t) {
          return 40 === t || 41 === t || 92 === t ? (e.consume(t), f) : f(t);
        }
      }
      function ev(e, t, r, n, a, i) {
        let o;
        let s = this,
          l = 0;
        return function (t) {
          return e.enter(n), e.enter(a), e.consume(t), e.exit(a), e.enter(i), c;
        };
        function c(p) {
          return l > 999 ||
            null === p ||
            91 === p ||
            (93 === p && !o) ||
            (94 === p && !l && "_hiddenFootnoteSupport" in s.parser.constructs)
            ? r(p)
            : 93 === p
            ? (e.exit(i), e.enter(a), e.consume(p), e.exit(a), e.exit(n), t)
            : en(p)
            ? (e.enter("lineEnding"), e.consume(p), e.exit("lineEnding"), c)
            : (e.enter("chunkString", { contentType: "string" }), u(p));
        }
        function u(t) {
          return null === t || 91 === t || 93 === t || en(t) || l++ > 999
            ? (e.exit("chunkString"), c(t))
            : (e.consume(t), o || (o = !ei(t)), 92 === t ? p : u);
        }
        function p(t) {
          return 91 === t || 92 === t || 93 === t
            ? (e.consume(t), l++, u)
            : u(t);
        }
      }
      function eO(e, t, r, n, a, i) {
        let o;
        return function (t) {
          return 34 === t || 39 === t || 40 === t
            ? (e.enter(n),
              e.enter(a),
              e.consume(t),
              e.exit(a),
              (o = 40 === t ? 41 : t),
              s)
            : r(t);
        };
        function s(r) {
          return r === o
            ? (e.enter(a), e.consume(r), e.exit(a), e.exit(n), t)
            : (e.enter(i), l(r));
        }
        function l(t) {
          return t === o
            ? (e.exit(i), s(o))
            : null === t
            ? r(t)
            : en(t)
            ? (e.enter("lineEnding"),
              e.consume(t),
              e.exit("lineEnding"),
              ec(e, l, "linePrefix"))
            : (e.enter("chunkString", { contentType: "string" }), c(t));
        }
        function c(t) {
          return t === o || null === t || en(t)
            ? (e.exit("chunkString"), l(t))
            : (e.consume(t), 92 === t ? u : c);
        }
        function u(t) {
          return t === o || 92 === t ? (e.consume(t), c) : c(t);
        }
      }
      function eR(e, t) {
        let r;
        return function n(a) {
          return en(a)
            ? (e.enter("lineEnding"),
              e.consume(a),
              e.exit("lineEnding"),
              (r = !0),
              n)
            : ei(a)
            ? ec(e, n, r ? "linePrefix" : "lineSuffix")(a)
            : t(a);
        };
      }
      function eL(e) {
        return e
          .replace(/[\t\n\r ]+/g, " ")
          .replace(/^ | $/g, "")
          .toLowerCase()
          .toUpperCase();
      }
      let ex = {
          partial: !0,
          tokenize: function (e, t, r) {
            return function (t) {
              return ea(t) ? eR(e, n)(t) : r(t);
            };
            function n(t) {
              return eO(
                e,
                a,
                r,
                "definitionTitle",
                "definitionTitleMarker",
                "definitionTitleString"
              )(t);
            }
            function a(t) {
              return ei(t) ? ec(e, i, "whitespace")(t) : i(t);
            }
            function i(e) {
              return null === e || en(e) ? t(e) : r(e);
            }
          },
        },
        ew = {
          name: "codeIndented",
          tokenize: function (e, t, r) {
            let n = this;
            return function (t) {
              return e.enter("codeIndented"), ec(e, a, "linePrefix", 5)(t);
            };
            function a(t) {
              let a = n.events[n.events.length - 1];
              return a &&
                "linePrefix" === a[1].type &&
                a[2].sliceSerialize(a[1], !0).length >= 4
                ? (function t(r) {
                    return null === r
                      ? i(r)
                      : en(r)
                      ? e.attempt(eP, t, i)(r)
                      : (e.enter("codeFlowValue"),
                        (function r(n) {
                          return null === n || en(n)
                            ? (e.exit("codeFlowValue"), t(n))
                            : (e.consume(n), r);
                        })(r));
                  })(t)
                : r(t);
            }
            function i(r) {
              return e.exit("codeIndented"), t(r);
            }
          },
        },
        eP = {
          partial: !0,
          tokenize: function (e, t, r) {
            let n = this;
            return a;
            function a(t) {
              return n.parser.lazy[n.now().line]
                ? r(t)
                : en(t)
                ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), a)
                : ec(e, i, "linePrefix", 5)(t);
            }
            function i(e) {
              let i = n.events[n.events.length - 1];
              return i &&
                "linePrefix" === i[1].type &&
                i[2].sliceSerialize(i[1], !0).length >= 4
                ? t(e)
                : en(e)
                ? a(e)
                : r(e);
            }
          },
        },
        eM = {
          name: "setextUnderline",
          resolveTo: function (e, t) {
            let r,
              n,
              a,
              i = e.length;
            for (; i--; )
              if ("enter" === e[i][0]) {
                if ("content" === e[i][1].type) {
                  r = i;
                  break;
                }
                "paragraph" === e[i][1].type && (n = i);
              } else
                "content" === e[i][1].type && e.splice(i, 1),
                  a || "definition" !== e[i][1].type || (a = i);
            let o = {
              type: "setextHeading",
              start: { ...e[n][1].start },
              end: { ...e[e.length - 1][1].end },
            };
            return (
              (e[n][1].type = "setextHeadingText"),
              a
                ? (e.splice(n, 0, ["enter", o, t]),
                  e.splice(a + 1, 0, ["exit", e[r][1], t]),
                  (e[r][1].end = { ...e[a][1].end }))
                : (e[r][1] = o),
              e.push(["exit", o, t]),
              e
            );
          },
          tokenize: function (e, t, r) {
            let n;
            let a = this;
            return function (t) {
              let o,
                s = a.events.length;
              for (; s--; )
                if (
                  "lineEnding" !== a.events[s][1].type &&
                  "linePrefix" !== a.events[s][1].type &&
                  "content" !== a.events[s][1].type
                ) {
                  o = "paragraph" === a.events[s][1].type;
                  break;
                }
              return !a.parser.lazy[a.now().line] && (a.interrupt || o)
                ? (e.enter("setextHeadingLine"),
                  (n = t),
                  e.enter("setextHeadingLineSequence"),
                  (function t(r) {
                    return r === n
                      ? (e.consume(r), t)
                      : (e.exit("setextHeadingLineSequence"),
                        ei(r) ? ec(e, i, "lineSuffix")(r) : i(r));
                  })(t))
                : r(t);
            };
            function i(n) {
              return null === n || en(n)
                ? (e.exit("setextHeadingLine"), t(n))
                : r(n);
            }
          },
        },
        eB = [
          "address",
          "article",
          "aside",
          "base",
          "basefont",
          "blockquote",
          "body",
          "caption",
          "center",
          "col",
          "colgroup",
          "dd",
          "details",
          "dialog",
          "dir",
          "div",
          "dl",
          "dt",
          "fieldset",
          "figcaption",
          "figure",
          "footer",
          "form",
          "frame",
          "frameset",
          "h1",
          "h2",
          "h3",
          "h4",
          "h5",
          "h6",
          "head",
          "header",
          "hr",
          "html",
          "iframe",
          "legend",
          "li",
          "link",
          "main",
          "menu",
          "menuitem",
          "nav",
          "noframes",
          "ol",
          "optgroup",
          "option",
          "p",
          "param",
          "search",
          "section",
          "summary",
          "table",
          "tbody",
          "td",
          "tfoot",
          "th",
          "thead",
          "title",
          "tr",
          "track",
          "ul",
        ],
        eF = ["pre", "script", "style", "textarea"],
        eU = {
          partial: !0,
          tokenize: function (e, t, r) {
            return function (n) {
              return (
                e.enter("lineEnding"),
                e.consume(n),
                e.exit("lineEnding"),
                e.attempt(eh, t, r)
              );
            };
          },
        },
        eH = {
          partial: !0,
          tokenize: function (e, t, r) {
            let n = this;
            return function (t) {
              return en(t)
                ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), a)
                : r(t);
            };
            function a(e) {
              return n.parser.lazy[n.now().line] ? r(e) : t(e);
            }
          },
        },
        eq = {
          partial: !0,
          tokenize: function (e, t, r) {
            let n = this;
            return function (t) {
              return null === t
                ? r(t)
                : (e.enter("lineEnding"),
                  e.consume(t),
                  e.exit("lineEnding"),
                  a);
            };
            function a(e) {
              return n.parser.lazy[n.now().line] ? r(e) : t(e);
            }
          },
        },
        eG = {
          concrete: !0,
          name: "codeFenced",
          tokenize: function (e, t, r) {
            let n;
            let a = this,
              i = {
                partial: !0,
                tokenize: function (e, t, r) {
                  let i = 0;
                  return function (t) {
                    return (
                      e.enter("lineEnding"),
                      e.consume(t),
                      e.exit("lineEnding"),
                      o
                    );
                  };
                  function o(t) {
                    return (
                      e.enter("codeFencedFence"),
                      ei(t)
                        ? ec(
                            e,
                            l,
                            "linePrefix",
                            a.parser.constructs.disable.null.includes(
                              "codeIndented"
                            )
                              ? void 0
                              : 4
                          )(t)
                        : l(t)
                    );
                  }
                  function l(t) {
                    return t === n
                      ? (e.enter("codeFencedFenceSequence"),
                        (function t(a) {
                          return a === n
                            ? (i++, e.consume(a), t)
                            : i >= s
                            ? (e.exit("codeFencedFenceSequence"),
                              ei(a) ? ec(e, c, "whitespace")(a) : c(a))
                            : r(a);
                        })(t))
                      : r(t);
                  }
                  function c(n) {
                    return null === n || en(n)
                      ? (e.exit("codeFencedFence"), t(n))
                      : r(n);
                  }
                },
              },
              o = 0,
              s = 0;
            return function (t) {
              return (function (t) {
                let i = a.events[a.events.length - 1];
                return (
                  (o =
                    i && "linePrefix" === i[1].type
                      ? i[2].sliceSerialize(i[1], !0).length
                      : 0),
                  (n = t),
                  e.enter("codeFenced"),
                  e.enter("codeFencedFence"),
                  e.enter("codeFencedFenceSequence"),
                  (function t(a) {
                    return a === n
                      ? (s++, e.consume(a), t)
                      : s < 3
                      ? r(a)
                      : (e.exit("codeFencedFenceSequence"),
                        ei(a) ? ec(e, l, "whitespace")(a) : l(a));
                  })(t)
                );
              })(t);
            };
            function l(i) {
              return null === i || en(i)
                ? (e.exit("codeFencedFence"),
                  a.interrupt ? t(i) : e.check(eq, u, f)(i))
                : (e.enter("codeFencedFenceInfo"),
                  e.enter("chunkString", { contentType: "string" }),
                  (function t(a) {
                    return null === a || en(a)
                      ? (e.exit("chunkString"),
                        e.exit("codeFencedFenceInfo"),
                        l(a))
                      : ei(a)
                      ? (e.exit("chunkString"),
                        e.exit("codeFencedFenceInfo"),
                        ec(e, c, "whitespace")(a))
                      : 96 === a && a === n
                      ? r(a)
                      : (e.consume(a), t);
                  })(i));
            }
            function c(t) {
              return null === t || en(t)
                ? l(t)
                : (e.enter("codeFencedFenceMeta"),
                  e.enter("chunkString", { contentType: "string" }),
                  (function t(a) {
                    return null === a || en(a)
                      ? (e.exit("chunkString"),
                        e.exit("codeFencedFenceMeta"),
                        l(a))
                      : 96 === a && a === n
                      ? r(a)
                      : (e.consume(a), t);
                  })(t));
            }
            function u(t) {
              return e.attempt(i, f, p)(t);
            }
            function p(t) {
              return (
                e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), d
              );
            }
            function d(t) {
              return o > 0 && ei(t) ? ec(e, h, "linePrefix", o + 1)(t) : h(t);
            }
            function h(t) {
              return null === t || en(t)
                ? e.check(eq, u, f)(t)
                : (e.enter("codeFlowValue"),
                  (function t(r) {
                    return null === r || en(r)
                      ? (e.exit("codeFlowValue"), h(r))
                      : (e.consume(r), t);
                  })(t));
            }
            function f(r) {
              return e.exit("codeFenced"), t(r);
            }
          },
        },
        eY = document.createElement("i");
      function eV(e) {
        let t = "&" + e + ";";
        eY.innerHTML = t;
        let r = eY.textContent;
        return (
          (59 !== r.charCodeAt(r.length - 1) || "semi" === e) && r !== t && r
        );
      }
      let ez = {
          name: "characterReference",
          tokenize: function (e, t, r) {
            let n, a;
            let i = this,
              o = 0;
            return function (t) {
              return (
                e.enter("characterReference"),
                e.enter("characterReferenceMarker"),
                e.consume(t),
                e.exit("characterReferenceMarker"),
                s
              );
            };
            function s(t) {
              return 35 === t
                ? (e.enter("characterReferenceMarkerNumeric"),
                  e.consume(t),
                  e.exit("characterReferenceMarkerNumeric"),
                  l)
                : (e.enter("characterReferenceValue"), (n = 31), (a = $), c(t));
            }
            function l(t) {
              return 88 === t || 120 === t
                ? (e.enter("characterReferenceMarkerHexadecimal"),
                  e.consume(t),
                  e.exit("characterReferenceMarkerHexadecimal"),
                  e.enter("characterReferenceValue"),
                  (n = 6),
                  (a = et),
                  c)
                : (e.enter("characterReferenceValue"), (n = 7), (a = ee), c(t));
            }
            function c(s) {
              if (59 === s && o) {
                let n = e.exit("characterReferenceValue");
                return a !== $ || eV(i.sliceSerialize(n))
                  ? (e.enter("characterReferenceMarker"),
                    e.consume(s),
                    e.exit("characterReferenceMarker"),
                    e.exit("characterReference"),
                    t)
                  : r(s);
              }
              return a(s) && o++ < n ? (e.consume(s), c) : r(s);
            }
          },
        },
        ej = {
          name: "characterEscape",
          tokenize: function (e, t, r) {
            return function (t) {
              return (
                e.enter("characterEscape"),
                e.enter("escapeMarker"),
                e.consume(t),
                e.exit("escapeMarker"),
                n
              );
            };
            function n(n) {
              return er(n)
                ? (e.enter("characterEscapeValue"),
                  e.consume(n),
                  e.exit("characterEscapeValue"),
                  e.exit("characterEscape"),
                  t)
                : r(n);
            }
          },
        },
        eW = {
          name: "lineEnding",
          tokenize: function (e, t) {
            return function (r) {
              return (
                e.enter("lineEnding"),
                e.consume(r),
                e.exit("lineEnding"),
                ec(e, t, "linePrefix")
              );
            };
          },
        };
      function eQ(e, t, r) {
        let n = [],
          a = -1;
        for (; ++a < e.length; ) {
          let i = e[a].resolveAll;
          i && !n.includes(i) && ((t = i(t, r)), n.push(i));
        }
        return t;
      }
      let eK = {
          name: "labelEnd",
          resolveAll: function (e) {
            let t = -1,
              r = [];
            for (; ++t < e.length; ) {
              let n = e[t][1];
              if (
                (r.push(e[t]),
                "labelImage" === n.type ||
                  "labelLink" === n.type ||
                  "labelEnd" === n.type)
              ) {
                let e = "labelImage" === n.type ? 4 : 2;
                (n.type = "data"), (t += e);
              }
            }
            return e.length !== r.length && V(e, 0, e.length, r), e;
          },
          resolveTo: function (e, t) {
            let r,
              n,
              a,
              i,
              o = e.length,
              s = 0;
            for (; o--; )
              if (((r = e[o][1]), n)) {
                if (
                  "link" === r.type ||
                  ("labelLink" === r.type && r._inactive)
                )
                  break;
                "enter" === e[o][0] &&
                  "labelLink" === r.type &&
                  (r._inactive = !0);
              } else if (a) {
                if (
                  "enter" === e[o][0] &&
                  ("labelImage" === r.type || "labelLink" === r.type) &&
                  !r._balanced &&
                  ((n = o), "labelLink" !== r.type)
                ) {
                  s = 2;
                  break;
                }
              } else "labelEnd" === r.type && (a = o);
            let l = {
                type: "labelLink" === e[n][1].type ? "link" : "image",
                start: { ...e[n][1].start },
                end: { ...e[e.length - 1][1].end },
              },
              c = {
                type: "label",
                start: { ...e[n][1].start },
                end: { ...e[a][1].end },
              },
              u = {
                type: "labelText",
                start: { ...e[n + s + 2][1].end },
                end: { ...e[a - 2][1].start },
              };
            return (
              (i = z(
                (i = [
                  ["enter", l, t],
                  ["enter", c, t],
                ]),
                e.slice(n + 1, n + s + 3)
              )),
              (i = z(i, [["enter", u, t]])),
              (i = z(
                i,
                eQ(
                  t.parser.constructs.insideSpan.null,
                  e.slice(n + s + 4, a - 3),
                  t
                )
              )),
              (i = z(i, [["exit", u, t], e[a - 2], e[a - 1], ["exit", c, t]])),
              (i = z(i, e.slice(a + 1))),
              (i = z(i, [["exit", l, t]])),
              V(e, n, e.length, i),
              e
            );
          },
          tokenize: function (e, t, r) {
            let n, a;
            let i = this,
              o = i.events.length;
            for (; o--; )
              if (
                ("labelImage" === i.events[o][1].type ||
                  "labelLink" === i.events[o][1].type) &&
                !i.events[o][1]._balanced
              ) {
                n = i.events[o][1];
                break;
              }
            return function (t) {
              return n
                ? n._inactive
                  ? u(t)
                  : ((a = i.parser.defined.includes(
                      eL(i.sliceSerialize({ start: n.end, end: i.now() }))
                    )),
                    e.enter("labelEnd"),
                    e.enter("labelMarker"),
                    e.consume(t),
                    e.exit("labelMarker"),
                    e.exit("labelEnd"),
                    s)
                : r(t);
            };
            function s(t) {
              return 40 === t
                ? e.attempt(eX, c, a ? c : u)(t)
                : 91 === t
                ? e.attempt(e$, c, a ? l : u)(t)
                : a
                ? c(t)
                : u(t);
            }
            function l(t) {
              return e.attempt(eZ, c, u)(t);
            }
            function c(e) {
              return t(e);
            }
            function u(e) {
              return (n._balanced = !0), r(e);
            }
          },
        },
        eX = {
          tokenize: function (e, t, r) {
            return function (t) {
              return (
                e.enter("resource"),
                e.enter("resourceMarker"),
                e.consume(t),
                e.exit("resourceMarker"),
                n
              );
            };
            function n(t) {
              return ea(t) ? eR(e, a)(t) : a(t);
            }
            function a(t) {
              return 41 === t
                ? c(t)
                : eI(
                    e,
                    i,
                    o,
                    "resourceDestination",
                    "resourceDestinationLiteral",
                    "resourceDestinationLiteralMarker",
                    "resourceDestinationRaw",
                    "resourceDestinationString",
                    32
                  )(t);
            }
            function i(t) {
              return ea(t) ? eR(e, s)(t) : c(t);
            }
            function o(e) {
              return r(e);
            }
            function s(t) {
              return 34 === t || 39 === t || 40 === t
                ? eO(
                    e,
                    l,
                    r,
                    "resourceTitle",
                    "resourceTitleMarker",
                    "resourceTitleString"
                  )(t)
                : c(t);
            }
            function l(t) {
              return ea(t) ? eR(e, c)(t) : c(t);
            }
            function c(n) {
              return 41 === n
                ? (e.enter("resourceMarker"),
                  e.consume(n),
                  e.exit("resourceMarker"),
                  e.exit("resource"),
                  t)
                : r(n);
            }
          },
        },
        e$ = {
          tokenize: function (e, t, r) {
            let n = this;
            return function (t) {
              return ev.call(
                n,
                e,
                a,
                i,
                "reference",
                "referenceMarker",
                "referenceString"
              )(t);
            };
            function a(e) {
              return n.parser.defined.includes(
                eL(
                  n
                    .sliceSerialize(n.events[n.events.length - 1][1])
                    .slice(1, -1)
                )
              )
                ? t(e)
                : r(e);
            }
            function i(e) {
              return r(e);
            }
          },
        },
        eZ = {
          tokenize: function (e, t, r) {
            return function (t) {
              return (
                e.enter("reference"),
                e.enter("referenceMarker"),
                e.consume(t),
                e.exit("referenceMarker"),
                n
              );
            };
            function n(n) {
              return 93 === n
                ? (e.enter("referenceMarker"),
                  e.consume(n),
                  e.exit("referenceMarker"),
                  e.exit("reference"),
                  t)
                : r(n);
            }
          },
        },
        eJ = {
          name: "labelStartImage",
          resolveAll: eK.resolveAll,
          tokenize: function (e, t, r) {
            let n = this;
            return function (t) {
              return (
                e.enter("labelImage"),
                e.enter("labelImageMarker"),
                e.consume(t),
                e.exit("labelImageMarker"),
                a
              );
            };
            function a(t) {
              return 91 === t
                ? (e.enter("labelMarker"),
                  e.consume(t),
                  e.exit("labelMarker"),
                  e.exit("labelImage"),
                  i)
                : r(t);
            }
            function i(e) {
              return 94 === e && "_hiddenFootnoteSupport" in n.parser.constructs
                ? r(e)
                : t(e);
            }
          },
        };
      function e0(e) {
        return null === e || ea(e) || es(e) ? 1 : eo(e) ? 2 : void 0;
      }
      let e1 = {
        name: "attention",
        resolveAll: function (e, t) {
          let r,
            n,
            a,
            i,
            o,
            s,
            l,
            c,
            u = -1;
          for (; ++u < e.length; )
            if (
              "enter" === e[u][0] &&
              "attentionSequence" === e[u][1].type &&
              e[u][1]._close
            ) {
              for (r = u; r--; )
                if (
                  "exit" === e[r][0] &&
                  "attentionSequence" === e[r][1].type &&
                  e[r][1]._open &&
                  t.sliceSerialize(e[r][1]).charCodeAt(0) ===
                    t.sliceSerialize(e[u][1]).charCodeAt(0)
                ) {
                  if (
                    (e[r][1]._close || e[u][1]._open) &&
                    (e[u][1].end.offset - e[u][1].start.offset) % 3 &&
                    !(
                      (e[r][1].end.offset -
                        e[r][1].start.offset +
                        e[u][1].end.offset -
                        e[u][1].start.offset) %
                      3
                    )
                  )
                    continue;
                  s =
                    e[r][1].end.offset - e[r][1].start.offset > 1 &&
                    e[u][1].end.offset - e[u][1].start.offset > 1
                      ? 2
                      : 1;
                  let p = { ...e[r][1].end },
                    d = { ...e[u][1].start };
                  e2(p, -s),
                    e2(d, s),
                    (i = {
                      type: s > 1 ? "strongSequence" : "emphasisSequence",
                      start: p,
                      end: { ...e[r][1].end },
                    }),
                    (o = {
                      type: s > 1 ? "strongSequence" : "emphasisSequence",
                      start: { ...e[u][1].start },
                      end: d,
                    }),
                    (a = {
                      type: s > 1 ? "strongText" : "emphasisText",
                      start: { ...e[r][1].end },
                      end: { ...e[u][1].start },
                    }),
                    (n = {
                      type: s > 1 ? "strong" : "emphasis",
                      start: { ...i.start },
                      end: { ...o.end },
                    }),
                    (e[r][1].end = { ...i.start }),
                    (e[u][1].start = { ...o.end }),
                    (l = []),
                    e[r][1].end.offset - e[r][1].start.offset &&
                      (l = z(l, [
                        ["enter", e[r][1], t],
                        ["exit", e[r][1], t],
                      ])),
                    (l = z(l, [
                      ["enter", n, t],
                      ["enter", i, t],
                      ["exit", i, t],
                      ["enter", a, t],
                    ])),
                    (l = z(
                      l,
                      eQ(
                        t.parser.constructs.insideSpan.null,
                        e.slice(r + 1, u),
                        t
                      )
                    )),
                    (l = z(l, [
                      ["exit", a, t],
                      ["enter", o, t],
                      ["exit", o, t],
                      ["exit", n, t],
                    ])),
                    e[u][1].end.offset - e[u][1].start.offset
                      ? ((c = 2),
                        (l = z(l, [
                          ["enter", e[u][1], t],
                          ["exit", e[u][1], t],
                        ])))
                      : (c = 0),
                    V(e, r - 1, u - r + 3, l),
                    (u = r + l.length - c - 2);
                  break;
                }
            }
          for (u = -1; ++u < e.length; )
            "attentionSequence" === e[u][1].type && (e[u][1].type = "data");
          return e;
        },
        tokenize: function (e, t) {
          let r;
          let n = this.parser.constructs.attentionMarkers.null,
            a = this.previous,
            i = e0(a);
          return function (o) {
            return (
              (r = o),
              e.enter("attentionSequence"),
              (function o(s) {
                if (s === r) return e.consume(s), o;
                let l = e.exit("attentionSequence"),
                  c = e0(s),
                  u = !c || (2 === c && i) || n.includes(s),
                  p = !i || (2 === i && c) || n.includes(a);
                return (
                  (l._open = !!(42 === r ? u : u && (i || !p))),
                  (l._close = !!(42 === r ? p : p && (c || !u))),
                  t(s)
                );
              })(o)
            );
          };
        },
      };
      function e2(e, t) {
        (e.column += t), (e.offset += t), (e._bufferIndex += t);
      }
      let e5 = {
          name: "labelStartLink",
          resolveAll: eK.resolveAll,
          tokenize: function (e, t, r) {
            let n = this;
            return function (t) {
              return (
                e.enter("labelLink"),
                e.enter("labelMarker"),
                e.consume(t),
                e.exit("labelMarker"),
                e.exit("labelLink"),
                a
              );
            };
            function a(e) {
              return 94 === e && "_hiddenFootnoteSupport" in n.parser.constructs
                ? r(e)
                : t(e);
            }
          },
        },
        e3 = {
          42: eS,
          43: eS,
          45: eS,
          48: eS,
          49: eS,
          50: eS,
          51: eS,
          52: eS,
          53: eS,
          54: eS,
          55: eS,
          56: eS,
          57: eS,
          62: eN,
        },
        e8 = {
          91: {
            name: "definition",
            tokenize: function (e, t, r) {
              let n;
              let a = this;
              return function (t) {
                return (
                  e.enter("definition"),
                  ev.call(
                    a,
                    e,
                    i,
                    r,
                    "definitionLabel",
                    "definitionLabelMarker",
                    "definitionLabelString"
                  )(t)
                );
              };
              function i(t) {
                return ((n = eL(
                  a
                    .sliceSerialize(a.events[a.events.length - 1][1])
                    .slice(1, -1)
                )),
                58 === t)
                  ? (e.enter("definitionMarker"),
                    e.consume(t),
                    e.exit("definitionMarker"),
                    o)
                  : r(t);
              }
              function o(t) {
                return ea(t) ? eR(e, s)(t) : s(t);
              }
              function s(t) {
                return eI(
                  e,
                  l,
                  r,
                  "definitionDestination",
                  "definitionDestinationLiteral",
                  "definitionDestinationLiteralMarker",
                  "definitionDestinationRaw",
                  "definitionDestinationString"
                )(t);
              }
              function l(t) {
                return e.attempt(ex, c, c)(t);
              }
              function c(t) {
                return ei(t) ? ec(e, u, "whitespace")(t) : u(t);
              }
              function u(i) {
                return null === i || en(i)
                  ? (e.exit("definition"), a.parser.defined.push(n), t(i))
                  : r(i);
              }
            },
          },
        },
        e4 = { [-2]: ew, [-1]: ew, 32: ew },
        e6 = {
          35: {
            name: "headingAtx",
            resolve: function (e, t) {
              let r,
                n,
                a = e.length - 2,
                i = 3;
              return (
                "whitespace" === e[3][1].type && (i += 2),
                a - 2 > i && "whitespace" === e[a][1].type && (a -= 2),
                "atxHeadingSequence" === e[a][1].type &&
                  (i === a - 1 ||
                    (a - 4 > i && "whitespace" === e[a - 2][1].type)) &&
                  (a -= i + 1 === a ? 2 : 4),
                a > i &&
                  ((r = {
                    type: "atxHeadingText",
                    start: e[i][1].start,
                    end: e[a][1].end,
                  }),
                  (n = {
                    type: "chunkText",
                    start: e[i][1].start,
                    end: e[a][1].end,
                    contentType: "text",
                  }),
                  V(e, i, a - i + 1, [
                    ["enter", r, t],
                    ["enter", n, t],
                    ["exit", n, t],
                    ["exit", r, t],
                  ])),
                e
              );
            },
            tokenize: function (e, t, r) {
              let n = 0;
              return function (a) {
                return (
                  e.enter("atxHeading"),
                  e.enter("atxHeadingSequence"),
                  (function a(i) {
                    return 35 === i && n++ < 6
                      ? (e.consume(i), a)
                      : null === i || ea(i)
                      ? (e.exit("atxHeadingSequence"),
                        (function r(n) {
                          return 35 === n
                            ? (e.enter("atxHeadingSequence"),
                              (function t(n) {
                                return 35 === n
                                  ? (e.consume(n), t)
                                  : (e.exit("atxHeadingSequence"), r(n));
                              })(n))
                            : null === n || en(n)
                            ? (e.exit("atxHeading"), t(n))
                            : ei(n)
                            ? ec(e, r, "whitespace")(n)
                            : (e.enter("atxHeadingText"),
                              (function t(n) {
                                return null === n || 35 === n || ea(n)
                                  ? (e.exit("atxHeadingText"), r(n))
                                  : (e.consume(n), t);
                              })(n));
                        })(i))
                      : r(i);
                  })(a)
                );
              };
            },
          },
          42: e_,
          45: [eM, e_],
          60: {
            concrete: !0,
            name: "htmlFlow",
            resolveTo: function (e) {
              let t = e.length;
              for (
                ;
                t-- && ("enter" !== e[t][0] || "htmlFlow" !== e[t][1].type);

              );
              return (
                t > 1 &&
                  "linePrefix" === e[t - 2][1].type &&
                  ((e[t][1].start = e[t - 2][1].start),
                  (e[t + 1][1].start = e[t - 2][1].start),
                  e.splice(t - 2, 2)),
                e
              );
            },
            tokenize: function (e, t, r) {
              let n, a, i, o, s;
              let l = this;
              return function (t) {
                return (
                  e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(t), c
                );
              };
              function c(o) {
                return 33 === o
                  ? (e.consume(o), u)
                  : 47 === o
                  ? (e.consume(o), (a = !0), h)
                  : 63 === o
                  ? (e.consume(o), (n = 3), l.interrupt ? t : L)
                  : X(o)
                  ? (e.consume(o), (i = String.fromCharCode(o)), f)
                  : r(o);
              }
              function u(a) {
                return 45 === a
                  ? (e.consume(a), (n = 2), p)
                  : 91 === a
                  ? (e.consume(a), (n = 5), (o = 0), d)
                  : X(a)
                  ? (e.consume(a), (n = 4), l.interrupt ? t : L)
                  : r(a);
              }
              function p(n) {
                return 45 === n ? (e.consume(n), l.interrupt ? t : L) : r(n);
              }
              function d(n) {
                let a = "CDATA[";
                return n === a.charCodeAt(o++)
                  ? (e.consume(n), o === a.length)
                    ? l.interrupt
                      ? t
                      : S
                    : d
                  : r(n);
              }
              function h(t) {
                return X(t)
                  ? (e.consume(t), (i = String.fromCharCode(t)), f)
                  : r(t);
              }
              function f(o) {
                if (null === o || 47 === o || 62 === o || ea(o)) {
                  let s = 47 === o,
                    c = i.toLowerCase();
                  return !s && !a && eF.includes(c)
                    ? ((n = 1), l.interrupt ? t(o) : S(o))
                    : eB.includes(i.toLowerCase())
                    ? ((n = 6), s)
                      ? (e.consume(o), m)
                      : l.interrupt
                      ? t(o)
                      : S(o)
                    : ((n = 7),
                      l.interrupt && !l.parser.lazy[l.now().line]
                        ? r(o)
                        : a
                        ? (function t(r) {
                            return ei(r) ? (e.consume(r), t) : y(r);
                          })(o)
                        : g(o));
                }
                return 45 === o || $(o)
                  ? (e.consume(o), (i += String.fromCharCode(o)), f)
                  : r(o);
              }
              function m(n) {
                return 62 === n ? (e.consume(n), l.interrupt ? t : S) : r(n);
              }
              function g(t) {
                return 47 === t
                  ? (e.consume(t), y)
                  : 58 === t || 95 === t || X(t)
                  ? (e.consume(t), E)
                  : ei(t)
                  ? (e.consume(t), g)
                  : y(t);
              }
              function E(t) {
                return 45 === t || 46 === t || 58 === t || 95 === t || $(t)
                  ? (e.consume(t), E)
                  : T(t);
              }
              function T(t) {
                return 61 === t
                  ? (e.consume(t), A)
                  : ei(t)
                  ? (e.consume(t), T)
                  : g(t);
              }
              function A(t) {
                return null === t ||
                  60 === t ||
                  61 === t ||
                  62 === t ||
                  96 === t
                  ? r(t)
                  : 34 === t || 39 === t
                  ? (e.consume(t), (s = t), b)
                  : ei(t)
                  ? (e.consume(t), A)
                  : (function t(r) {
                      return null === r ||
                        34 === r ||
                        39 === r ||
                        47 === r ||
                        60 === r ||
                        61 === r ||
                        62 === r ||
                        96 === r ||
                        ea(r)
                        ? T(r)
                        : (e.consume(r), t);
                    })(t);
              }
              function b(t) {
                return t === s
                  ? (e.consume(t), (s = null), D)
                  : null === t || en(t)
                  ? r(t)
                  : (e.consume(t), b);
              }
              function D(e) {
                return 47 === e || 62 === e || ei(e) ? g(e) : r(e);
              }
              function y(t) {
                return 62 === t ? (e.consume(t), _) : r(t);
              }
              function _(t) {
                return null === t || en(t)
                  ? S(t)
                  : ei(t)
                  ? (e.consume(t), _)
                  : r(t);
              }
              function S(t) {
                return 45 === t && 2 === n
                  ? (e.consume(t), I)
                  : 60 === t && 1 === n
                  ? (e.consume(t), v)
                  : 62 === t && 4 === n
                  ? (e.consume(t), x)
                  : 63 === t && 3 === n
                  ? (e.consume(t), L)
                  : 93 === t && 5 === n
                  ? (e.consume(t), R)
                  : en(t) && (6 === n || 7 === n)
                  ? (e.exit("htmlFlowData"), e.check(eU, w, C)(t))
                  : null === t || en(t)
                  ? (e.exit("htmlFlowData"), C(t))
                  : (e.consume(t), S);
              }
              function C(t) {
                return e.check(eH, k, w)(t);
              }
              function k(t) {
                return (
                  e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), N
                );
              }
              function N(t) {
                return null === t || en(t)
                  ? C(t)
                  : (e.enter("htmlFlowData"), S(t));
              }
              function I(t) {
                return 45 === t ? (e.consume(t), L) : S(t);
              }
              function v(t) {
                return 47 === t ? (e.consume(t), (i = ""), O) : S(t);
              }
              function O(t) {
                if (62 === t) {
                  let r = i.toLowerCase();
                  return eF.includes(r) ? (e.consume(t), x) : S(t);
                }
                return X(t) && i.length < 8
                  ? (e.consume(t), (i += String.fromCharCode(t)), O)
                  : S(t);
              }
              function R(t) {
                return 93 === t ? (e.consume(t), L) : S(t);
              }
              function L(t) {
                return 62 === t
                  ? (e.consume(t), x)
                  : 45 === t && 2 === n
                  ? (e.consume(t), L)
                  : S(t);
              }
              function x(t) {
                return null === t || en(t)
                  ? (e.exit("htmlFlowData"), w(t))
                  : (e.consume(t), x);
              }
              function w(r) {
                return e.exit("htmlFlow"), t(r);
              }
            },
          },
          61: eM,
          95: e_,
          96: eG,
          126: eG,
        },
        e9 = { 38: ez, 92: ej },
        e7 = {
          [-5]: eW,
          [-4]: eW,
          [-3]: eW,
          33: eJ,
          38: ez,
          42: e1,
          60: [
            {
              name: "autolink",
              tokenize: function (e, t, r) {
                let n = 0;
                return function (t) {
                  return (
                    e.enter("autolink"),
                    e.enter("autolinkMarker"),
                    e.consume(t),
                    e.exit("autolinkMarker"),
                    e.enter("autolinkProtocol"),
                    a
                  );
                };
                function a(t) {
                  return X(t) ? (e.consume(t), i) : 64 === t ? r(t) : s(t);
                }
                function i(t) {
                  return 43 === t || 45 === t || 46 === t || $(t)
                    ? ((n = 1),
                      (function t(r) {
                        return 58 === r
                          ? (e.consume(r), (n = 0), o)
                          : (43 === r || 45 === r || 46 === r || $(r)) &&
                            n++ < 32
                          ? (e.consume(r), t)
                          : ((n = 0), s(r));
                      })(t))
                    : s(t);
                }
                function o(n) {
                  return 62 === n
                    ? (e.exit("autolinkProtocol"),
                      e.enter("autolinkMarker"),
                      e.consume(n),
                      e.exit("autolinkMarker"),
                      e.exit("autolink"),
                      t)
                    : null === n || 32 === n || 60 === n || J(n)
                    ? r(n)
                    : (e.consume(n), o);
                }
                function s(t) {
                  return 64 === t
                    ? (e.consume(t), l)
                    : Z(t)
                    ? (e.consume(t), s)
                    : r(t);
                }
                function l(a) {
                  return $(a)
                    ? (function a(i) {
                        return 46 === i
                          ? (e.consume(i), (n = 0), l)
                          : 62 === i
                          ? ((e.exit("autolinkProtocol").type =
                              "autolinkEmail"),
                            e.enter("autolinkMarker"),
                            e.consume(i),
                            e.exit("autolinkMarker"),
                            e.exit("autolink"),
                            t)
                          : (function t(i) {
                              if ((45 === i || $(i)) && n++ < 63) {
                                let r = 45 === i ? t : a;
                                return e.consume(i), r;
                              }
                              return r(i);
                            })(i);
                      })(a)
                    : r(a);
                }
              },
            },
            {
              name: "htmlText",
              tokenize: function (e, t, r) {
                let n, a, i;
                let o = this;
                return function (t) {
                  return (
                    e.enter("htmlText"),
                    e.enter("htmlTextData"),
                    e.consume(t),
                    s
                  );
                };
                function s(t) {
                  return 33 === t
                    ? (e.consume(t), l)
                    : 47 === t
                    ? (e.consume(t), b)
                    : 63 === t
                    ? (e.consume(t), T)
                    : X(t)
                    ? (e.consume(t), y)
                    : r(t);
                }
                function l(t) {
                  return 45 === t
                    ? (e.consume(t), c)
                    : 91 === t
                    ? (e.consume(t), (a = 0), h)
                    : X(t)
                    ? (e.consume(t), E)
                    : r(t);
                }
                function c(t) {
                  return 45 === t ? (e.consume(t), d) : r(t);
                }
                function u(t) {
                  return null === t
                    ? r(t)
                    : 45 === t
                    ? (e.consume(t), p)
                    : en(t)
                    ? ((i = u), O(t))
                    : (e.consume(t), u);
                }
                function p(t) {
                  return 45 === t ? (e.consume(t), d) : u(t);
                }
                function d(e) {
                  return 62 === e ? v(e) : 45 === e ? p(e) : u(e);
                }
                function h(t) {
                  let n = "CDATA[";
                  return t === n.charCodeAt(a++)
                    ? (e.consume(t), a === n.length ? f : h)
                    : r(t);
                }
                function f(t) {
                  return null === t
                    ? r(t)
                    : 93 === t
                    ? (e.consume(t), m)
                    : en(t)
                    ? ((i = f), O(t))
                    : (e.consume(t), f);
                }
                function m(t) {
                  return 93 === t ? (e.consume(t), g) : f(t);
                }
                function g(t) {
                  return 62 === t ? v(t) : 93 === t ? (e.consume(t), g) : f(t);
                }
                function E(t) {
                  return null === t || 62 === t
                    ? v(t)
                    : en(t)
                    ? ((i = E), O(t))
                    : (e.consume(t), E);
                }
                function T(t) {
                  return null === t
                    ? r(t)
                    : 63 === t
                    ? (e.consume(t), A)
                    : en(t)
                    ? ((i = T), O(t))
                    : (e.consume(t), T);
                }
                function A(e) {
                  return 62 === e ? v(e) : T(e);
                }
                function b(t) {
                  return X(t) ? (e.consume(t), D) : r(t);
                }
                function D(t) {
                  return 45 === t || $(t)
                    ? (e.consume(t), D)
                    : (function t(r) {
                        return en(r)
                          ? ((i = t), O(r))
                          : ei(r)
                          ? (e.consume(r), t)
                          : v(r);
                      })(t);
                }
                function y(t) {
                  return 45 === t || $(t)
                    ? (e.consume(t), y)
                    : 47 === t || 62 === t || ea(t)
                    ? _(t)
                    : r(t);
                }
                function _(t) {
                  return 47 === t
                    ? (e.consume(t), v)
                    : 58 === t || 95 === t || X(t)
                    ? (e.consume(t), S)
                    : en(t)
                    ? ((i = _), O(t))
                    : ei(t)
                    ? (e.consume(t), _)
                    : v(t);
                }
                function S(t) {
                  return 45 === t || 46 === t || 58 === t || 95 === t || $(t)
                    ? (e.consume(t), S)
                    : (function t(r) {
                        return 61 === r
                          ? (e.consume(r), C)
                          : en(r)
                          ? ((i = t), O(r))
                          : ei(r)
                          ? (e.consume(r), t)
                          : _(r);
                      })(t);
                }
                function C(t) {
                  return null === t ||
                    60 === t ||
                    61 === t ||
                    62 === t ||
                    96 === t
                    ? r(t)
                    : 34 === t || 39 === t
                    ? (e.consume(t), (n = t), k)
                    : en(t)
                    ? ((i = C), O(t))
                    : ei(t)
                    ? (e.consume(t), C)
                    : (e.consume(t), N);
                }
                function k(t) {
                  return t === n
                    ? (e.consume(t), (n = void 0), I)
                    : null === t
                    ? r(t)
                    : en(t)
                    ? ((i = k), O(t))
                    : (e.consume(t), k);
                }
                function N(t) {
                  return null === t ||
                    34 === t ||
                    39 === t ||
                    60 === t ||
                    61 === t ||
                    96 === t
                    ? r(t)
                    : 47 === t || 62 === t || ea(t)
                    ? _(t)
                    : (e.consume(t), N);
                }
                function I(e) {
                  return 47 === e || 62 === e || ea(e) ? _(e) : r(e);
                }
                function v(n) {
                  return 62 === n
                    ? (e.consume(n),
                      e.exit("htmlTextData"),
                      e.exit("htmlText"),
                      t)
                    : r(n);
                }
                function O(t) {
                  return (
                    e.exit("htmlTextData"),
                    e.enter("lineEnding"),
                    e.consume(t),
                    e.exit("lineEnding"),
                    R
                  );
                }
                function R(t) {
                  return ei(t)
                    ? ec(
                        e,
                        L,
                        "linePrefix",
                        o.parser.constructs.disable.null.includes(
                          "codeIndented"
                        )
                          ? void 0
                          : 4
                      )(t)
                    : L(t);
                }
                function L(t) {
                  return e.enter("htmlTextData"), i(t);
                }
              },
            },
          ],
          91: e5,
          92: [
            {
              name: "hardBreakEscape",
              tokenize: function (e, t, r) {
                return function (t) {
                  return e.enter("hardBreakEscape"), e.consume(t), n;
                };
                function n(n) {
                  return en(n) ? (e.exit("hardBreakEscape"), t(n)) : r(n);
                }
              },
            },
            ej,
          ],
          93: eK,
          95: e1,
          96: {
            name: "codeText",
            previous: function (e) {
              return (
                96 !== e ||
                "characterEscape" ===
                  this.events[this.events.length - 1][1].type
              );
            },
            resolve: function (e) {
              let t,
                r,
                n = e.length - 4,
                a = 3;
              if (
                ("lineEnding" === e[3][1].type || "space" === e[a][1].type) &&
                ("lineEnding" === e[n][1].type || "space" === e[n][1].type)
              ) {
                for (t = a; ++t < n; )
                  if ("codeTextData" === e[t][1].type) {
                    (e[a][1].type = "codeTextPadding"),
                      (e[n][1].type = "codeTextPadding"),
                      (a += 2),
                      (n -= 2);
                    break;
                  }
              }
              for (t = a - 1, n++; ++t <= n; )
                void 0 === r
                  ? t !== n && "lineEnding" !== e[t][1].type && (r = t)
                  : (t === n || "lineEnding" === e[t][1].type) &&
                    ((e[r][1].type = "codeTextData"),
                    t !== r + 2 &&
                      ((e[r][1].end = e[t - 1][1].end),
                      e.splice(r + 2, t - r - 2),
                      (n -= t - r - 2),
                      (t = r + 2)),
                    (r = void 0));
              return e;
            },
            tokenize: function (e, t, r) {
              let n,
                a,
                i = 0;
              return function (t) {
                return (
                  e.enter("codeText"),
                  e.enter("codeTextSequence"),
                  (function t(r) {
                    return 96 === r
                      ? (e.consume(r), i++, t)
                      : (e.exit("codeTextSequence"), o(r));
                  })(t)
                );
              };
              function o(l) {
                return null === l
                  ? r(l)
                  : 32 === l
                  ? (e.enter("space"), e.consume(l), e.exit("space"), o)
                  : 96 === l
                  ? ((a = e.enter("codeTextSequence")),
                    (n = 0),
                    (function r(o) {
                      return 96 === o
                        ? (e.consume(o), n++, r)
                        : n === i
                        ? (e.exit("codeTextSequence"), e.exit("codeText"), t(o))
                        : ((a.type = "codeTextData"), s(o));
                    })(l))
                  : en(l)
                  ? (e.enter("lineEnding"),
                    e.consume(l),
                    e.exit("lineEnding"),
                    o)
                  : (e.enter("codeTextData"), s(l));
              }
              function s(t) {
                return null === t || 32 === t || 96 === t || en(t)
                  ? (e.exit("codeTextData"), o(t))
                  : (e.consume(t), s);
              }
            },
          },
        },
        te = { null: [e1, eE] },
        tt = { null: [42, 95] },
        tr = { null: [] },
        tn = /[\0\t\n\r]/g;
      function ta(e, t) {
        let r = Number.parseInt(e, t);
        return r < 9 ||
          11 === r ||
          (r > 13 && r < 32) ||
          (r > 126 && r < 160) ||
          (r > 55295 && r < 57344) ||
          (r > 64975 && r < 65008) ||
          (65535 & r) == 65535 ||
          (65535 & r) == 65534 ||
          r > 1114111
          ? "�"
          : String.fromCodePoint(r);
      }
      let ti =
        /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
      function to(e, t, r) {
        if (t) return t;
        if (35 === r.charCodeAt(0)) {
          let e = r.charCodeAt(1),
            t = 120 === e || 88 === e;
          return ta(r.slice(t ? 2 : 1), t ? 16 : 10);
        }
        return eV(r) || e;
      }
      let ts = {}.hasOwnProperty;
      function tl(e) {
        return { line: e.line, column: e.column, offset: e.offset };
      }
      function tc(e, t) {
        if (e)
          throw Error(
            "Cannot close `" +
              e.type +
              "` (" +
              A({ start: e.start, end: e.end }) +
              "): a different token (`" +
              t.type +
              "`, " +
              A({ start: t.start, end: t.end }) +
              ") is open"
          );
        throw Error(
          "Cannot close document, a token (`" +
            t.type +
            "`, " +
            A({ start: t.start, end: t.end }) +
            ") is still open"
        );
      }
      function tu(e) {
        let t = this;
        t.parser = function (r) {
          var a, i;
          let o, s, l, c;
          return (
            "string" !=
              typeof (a = {
                ...t.data("settings"),
                ...e,
                extensions: t.data("micromarkExtensions") || [],
                mdastExtensions: t.data("fromMarkdownExtensions") || [],
              }) && ((i = a), (a = void 0)),
            (function (e) {
              let t = {
                transforms: [],
                canContainEols: [
                  "emphasis",
                  "fragment",
                  "heading",
                  "paragraph",
                  "strong",
                ],
                enter: {
                  autolink: n(E),
                  autolinkProtocol: c,
                  autolinkEmail: c,
                  atxHeading: n(f),
                  blockQuote: n(function () {
                    return { type: "blockquote", children: [] };
                  }),
                  characterEscape: c,
                  characterReference: c,
                  codeFenced: n(h),
                  codeFencedFenceInfo: a,
                  codeFencedFenceMeta: a,
                  codeIndented: n(h, a),
                  codeText: n(function () {
                    return { type: "inlineCode", value: "" };
                  }, a),
                  codeTextData: c,
                  data: c,
                  codeFlowValue: c,
                  definition: n(function () {
                    return {
                      type: "definition",
                      identifier: "",
                      label: null,
                      title: null,
                      url: "",
                    };
                  }),
                  definitionDestinationString: a,
                  definitionLabelString: a,
                  definitionTitleString: a,
                  emphasis: n(function () {
                    return { type: "emphasis", children: [] };
                  }),
                  hardBreakEscape: n(m),
                  hardBreakTrailing: n(m),
                  htmlFlow: n(g, a),
                  htmlFlowData: c,
                  htmlText: n(g, a),
                  htmlTextData: c,
                  image: n(function () {
                    return { type: "image", title: null, url: "", alt: null };
                  }),
                  label: a,
                  link: n(E),
                  listItem: n(function (e) {
                    return {
                      type: "listItem",
                      spread: e._spread,
                      checked: null,
                      children: [],
                    };
                  }),
                  listItemValue: function (e) {
                    this.data.expectingFirstListItemValue &&
                      ((this.stack[this.stack.length - 2].start =
                        Number.parseInt(this.sliceSerialize(e), 10)),
                      (this.data.expectingFirstListItemValue = void 0));
                  },
                  listOrdered: n(T, function () {
                    this.data.expectingFirstListItemValue = !0;
                  }),
                  listUnordered: n(T),
                  paragraph: n(function () {
                    return { type: "paragraph", children: [] };
                  }),
                  reference: function () {
                    this.data.referenceType = "collapsed";
                  },
                  referenceString: a,
                  resourceDestinationString: a,
                  resourceTitleString: a,
                  setextHeading: n(f),
                  strong: n(function () {
                    return { type: "strong", children: [] };
                  }),
                  thematicBreak: n(function () {
                    return { type: "thematicBreak" };
                  }),
                },
                exit: {
                  atxHeading: o(),
                  atxHeadingSequence: function (e) {
                    let t = this.stack[this.stack.length - 1];
                    if (!t.depth) {
                      let r = this.sliceSerialize(e).length;
                      t.depth = r;
                    }
                  },
                  autolink: o(),
                  autolinkEmail: function (e) {
                    u.call(this, e),
                      (this.stack[this.stack.length - 1].url =
                        "mailto:" + this.sliceSerialize(e));
                  },
                  autolinkProtocol: function (e) {
                    u.call(this, e),
                      (this.stack[this.stack.length - 1].url =
                        this.sliceSerialize(e));
                  },
                  blockQuote: o(),
                  characterEscapeValue: u,
                  characterReferenceMarkerHexadecimal: d,
                  characterReferenceMarkerNumeric: d,
                  characterReferenceValue: function (e) {
                    let t;
                    let r = this.sliceSerialize(e),
                      n = this.data.characterReferenceType;
                    n
                      ? ((t = ta(
                          r,
                          "characterReferenceMarkerNumeric" === n ? 10 : 16
                        )),
                        (this.data.characterReferenceType = void 0))
                      : (t = eV(r));
                    let a = this.stack[this.stack.length - 1];
                    a.value += t;
                  },
                  characterReference: function (e) {
                    this.stack.pop().position.end = tl(e.end);
                  },
                  codeFenced: o(function () {
                    let e = this.resume();
                    (this.stack[this.stack.length - 1].value = e.replace(
                      /^(\r?\n|\r)|(\r?\n|\r)$/g,
                      ""
                    )),
                      (this.data.flowCodeInside = void 0);
                  }),
                  codeFencedFence: function () {
                    this.data.flowCodeInside ||
                      (this.buffer(), (this.data.flowCodeInside = !0));
                  },
                  codeFencedFenceInfo: function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].lang = e;
                  },
                  codeFencedFenceMeta: function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].meta = e;
                  },
                  codeFlowValue: u,
                  codeIndented: o(function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].value = e.replace(
                      /(\r?\n|\r)$/g,
                      ""
                    );
                  }),
                  codeText: o(function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].value = e;
                  }),
                  codeTextData: u,
                  data: u,
                  definition: o(),
                  definitionDestinationString: function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].url = e;
                  },
                  definitionLabelString: function (e) {
                    let t = this.resume(),
                      r = this.stack[this.stack.length - 1];
                    (r.label = t),
                      (r.identifier = eL(this.sliceSerialize(e)).toLowerCase());
                  },
                  definitionTitleString: function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].title = e;
                  },
                  emphasis: o(),
                  hardBreakEscape: o(p),
                  hardBreakTrailing: o(p),
                  htmlFlow: o(function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].value = e;
                  }),
                  htmlFlowData: u,
                  htmlText: o(function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].value = e;
                  }),
                  htmlTextData: u,
                  image: o(function () {
                    let e = this.stack[this.stack.length - 1];
                    if (this.data.inReference) {
                      let t = this.data.referenceType || "shortcut";
                      (e.type += "Reference"),
                        (e.referenceType = t),
                        delete e.url,
                        delete e.title;
                    } else delete e.identifier, delete e.label;
                    this.data.referenceType = void 0;
                  }),
                  label: function () {
                    let e = this.stack[this.stack.length - 1],
                      t = this.resume(),
                      r = this.stack[this.stack.length - 1];
                    if (((this.data.inReference = !0), "link" === r.type)) {
                      let t = e.children;
                      r.children = t;
                    } else r.alt = t;
                  },
                  labelText: function (e) {
                    let t = this.sliceSerialize(e),
                      r = this.stack[this.stack.length - 2];
                    (r.label = t.replace(ti, to)),
                      (r.identifier = eL(t).toLowerCase());
                  },
                  lineEnding: function (e) {
                    let r = this.stack[this.stack.length - 1];
                    if (this.data.atHardBreak) {
                      (r.children[r.children.length - 1].position.end = tl(
                        e.end
                      )),
                        (this.data.atHardBreak = void 0);
                      return;
                    }
                    !this.data.setextHeadingSlurpLineEnding &&
                      t.canContainEols.includes(r.type) &&
                      (c.call(this, e), u.call(this, e));
                  },
                  link: o(function () {
                    let e = this.stack[this.stack.length - 1];
                    if (this.data.inReference) {
                      let t = this.data.referenceType || "shortcut";
                      (e.type += "Reference"),
                        (e.referenceType = t),
                        delete e.url,
                        delete e.title;
                    } else delete e.identifier, delete e.label;
                    this.data.referenceType = void 0;
                  }),
                  listItem: o(),
                  listOrdered: o(),
                  listUnordered: o(),
                  paragraph: o(),
                  referenceString: function (e) {
                    let t = this.resume(),
                      r = this.stack[this.stack.length - 1];
                    (r.label = t),
                      (r.identifier = eL(this.sliceSerialize(e)).toLowerCase()),
                      (this.data.referenceType = "full");
                  },
                  resourceDestinationString: function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].url = e;
                  },
                  resourceTitleString: function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].title = e;
                  },
                  resource: function () {
                    this.data.inReference = void 0;
                  },
                  setextHeading: o(function () {
                    this.data.setextHeadingSlurpLineEnding = void 0;
                  }),
                  setextHeadingLineSequence: function (e) {
                    this.stack[this.stack.length - 1].depth =
                      61 === this.sliceSerialize(e).codePointAt(0) ? 1 : 2;
                  },
                  setextHeadingText: function () {
                    this.data.setextHeadingSlurpLineEnding = !0;
                  },
                  strong: o(),
                  thematicBreak: o(),
                },
              };
              (function e(t, r) {
                let n = -1;
                for (; ++n < r.length; ) {
                  let a = r[n];
                  Array.isArray(a)
                    ? e(t, a)
                    : (function (e, t) {
                        let r;
                        for (r in t)
                          if (ts.call(t, r))
                            switch (r) {
                              case "canContainEols": {
                                let n = t[r];
                                n && e[r].push(...n);
                                break;
                              }
                              case "transforms": {
                                let n = t[r];
                                n && e[r].push(...n);
                                break;
                              }
                              case "enter":
                              case "exit": {
                                let n = t[r];
                                n && Object.assign(e[r], n);
                              }
                            }
                      })(t, a);
                }
              })(t, (e || {}).mdastExtensions || []);
              let r = {};
              return function (e) {
                let n = { type: "root", children: [] },
                  o = {
                    stack: [n],
                    tokenStack: [],
                    config: t,
                    enter: i,
                    exit: s,
                    buffer: a,
                    resume: l,
                    data: r,
                  },
                  c = [],
                  u = -1;
                for (; ++u < e.length; )
                  ("listOrdered" === e[u][1].type ||
                    "listUnordered" === e[u][1].type) &&
                    ("enter" === e[u][0]
                      ? c.push(u)
                      : (u = (function (e, t, r) {
                          let n,
                            a,
                            i,
                            o,
                            s = t - 1,
                            l = -1,
                            c = !1;
                          for (; ++s <= r; ) {
                            let t = e[s];
                            switch (t[1].type) {
                              case "listUnordered":
                              case "listOrdered":
                              case "blockQuote":
                                "enter" === t[0] ? l++ : l--, (o = void 0);
                                break;
                              case "lineEndingBlank":
                                "enter" === t[0] &&
                                  (!n || o || l || i || (i = s), (o = void 0));
                                break;
                              case "linePrefix":
                              case "listItemValue":
                              case "listItemMarker":
                              case "listItemPrefix":
                              case "listItemPrefixWhitespace":
                                break;
                              default:
                                o = void 0;
                            }
                            if (
                              (!l &&
                                "enter" === t[0] &&
                                "listItemPrefix" === t[1].type) ||
                              (-1 === l &&
                                "exit" === t[0] &&
                                ("listUnordered" === t[1].type ||
                                  "listOrdered" === t[1].type))
                            ) {
                              if (n) {
                                let o = s;
                                for (a = void 0; o--; ) {
                                  let t = e[o];
                                  if (
                                    "lineEnding" === t[1].type ||
                                    "lineEndingBlank" === t[1].type
                                  ) {
                                    if ("exit" === t[0]) continue;
                                    a &&
                                      ((e[a][1].type = "lineEndingBlank"),
                                      (c = !0)),
                                      (t[1].type = "lineEnding"),
                                      (a = o);
                                  } else if (
                                    "linePrefix" === t[1].type ||
                                    "blockQuotePrefix" === t[1].type ||
                                    "blockQuotePrefixWhitespace" ===
                                      t[1].type ||
                                    "blockQuoteMarker" === t[1].type ||
                                    "listItemIndent" === t[1].type
                                  );
                                  else break;
                                }
                                i && (!a || i < a) && (n._spread = !0),
                                  (n.end = Object.assign(
                                    {},
                                    a ? e[a][1].start : t[1].end
                                  )),
                                  e.splice(a || s, 0, ["exit", n, t[2]]),
                                  s++,
                                  r++;
                              }
                              if ("listItemPrefix" === t[1].type) {
                                let a = {
                                  type: "listItem",
                                  _spread: !1,
                                  start: Object.assign({}, t[1].start),
                                  end: void 0,
                                };
                                (n = a),
                                  e.splice(s, 0, ["enter", a, t[2]]),
                                  s++,
                                  r++,
                                  (i = void 0),
                                  (o = !0);
                              }
                            }
                          }
                          return (e[t][1]._spread = c), r;
                        })(e, c.pop(), u)));
                for (u = -1; ++u < e.length; ) {
                  let r = t[e[u][0]];
                  ts.call(r, e[u][1].type) &&
                    r[e[u][1].type].call(
                      Object.assign(
                        { sliceSerialize: e[u][2].sliceSerialize },
                        o
                      ),
                      e[u][1]
                    );
                }
                if (o.tokenStack.length > 0) {
                  let e = o.tokenStack[o.tokenStack.length - 1];
                  (e[1] || tc).call(o, void 0, e[0]);
                }
                for (
                  n.position = {
                    start: tl(
                      e.length > 0
                        ? e[0][1].start
                        : { line: 1, column: 1, offset: 0 }
                    ),
                    end: tl(
                      e.length > 0
                        ? e[e.length - 2][1].end
                        : { line: 1, column: 1, offset: 0 }
                    ),
                  },
                    u = -1;
                  ++u < t.transforms.length;

                )
                  n = t.transforms[u](n) || n;
                return n;
              };
              function n(e, t) {
                return function (r) {
                  i.call(this, e(r), r), t && t.call(this, r);
                };
              }
              function a() {
                this.stack.push({ type: "fragment", children: [] });
              }
              function i(e, t, r) {
                this.stack[this.stack.length - 1].children.push(e),
                  this.stack.push(e),
                  this.tokenStack.push([t, r || void 0]),
                  (e.position = { start: tl(t.start), end: void 0 });
              }
              function o(e) {
                return function (t) {
                  e && e.call(this, t), s.call(this, t);
                };
              }
              function s(e, t) {
                let r = this.stack.pop(),
                  n = this.tokenStack.pop();
                if (n)
                  n[0].type !== e.type &&
                    (t
                      ? t.call(this, e, n[0])
                      : (n[1] || tc).call(this, e, n[0]));
                else
                  throw Error(
                    "Cannot close `" +
                      e.type +
                      "` (" +
                      A({ start: e.start, end: e.end }) +
                      "): it’s not open"
                  );
                r.position.end = tl(e.end);
              }
              function l() {
                return G(
                  this.stack.pop(),
                  "boolean" != typeof q.includeImageAlt || q.includeImageAlt,
                  "boolean" != typeof q.includeHtml || q.includeHtml
                );
              }
              function c(e) {
                let t = this.stack[this.stack.length - 1].children,
                  r = t[t.length - 1];
                (r && "text" === r.type) ||
                  (((r = { type: "text", value: "" }).position = {
                    start: tl(e.start),
                    end: void 0,
                  }),
                  t.push(r)),
                  this.stack.push(r);
              }
              function u(e) {
                let t = this.stack.pop();
                (t.value += this.sliceSerialize(e)),
                  (t.position.end = tl(e.end));
              }
              function p() {
                this.data.atHardBreak = !0;
              }
              function d(e) {
                this.data.characterReferenceType = e.type;
              }
              function h() {
                return { type: "code", lang: null, meta: null, value: "" };
              }
              function f() {
                return { type: "heading", depth: 0, children: [] };
              }
              function m() {
                return { type: "break" };
              }
              function g() {
                return { type: "html", value: "" };
              }
              function E() {
                return { type: "link", title: null, url: "", children: [] };
              }
              function T(e) {
                return {
                  type: "list",
                  ordered: "listOrdered" === e.type,
                  start: null,
                  spread: e._spread,
                  children: [],
                };
              }
            })(i)(
              (function (e) {
                for (; !Q(e); );
                return e;
              })(
                (function (e) {
                  let t = {
                    constructs: (function (e) {
                      let t = {},
                        r = -1;
                      for (; ++r < e.length; )
                        (function (e, t) {
                          let r;
                          for (r in t) {
                            let n;
                            let a =
                                (K.call(e, r) ? e[r] : void 0) || (e[r] = {}),
                              i = t[r];
                            if (i)
                              for (n in i) {
                                K.call(a, n) || (a[n] = []);
                                let e = i[n];
                                (function (e, t) {
                                  let r = -1,
                                    n = [];
                                  for (; ++r < t.length; )
                                    ("after" === t[r].add ? e : n).push(t[r]);
                                  V(e, 0, 0, n);
                                })(a[n], Array.isArray(e) ? e : e ? [e] : []);
                              }
                          }
                        })(t, e[r]);
                      return t;
                    })([n, ...((e || {}).extensions || [])]),
                    content: r(eu),
                    defined: [],
                    document: r(ep),
                    flow: r(eg),
                    lazy: {},
                    string: r(eT),
                    text: r(eA),
                  };
                  return t;
                  function r(e) {
                    return function (r) {
                      return (function (e, t, r) {
                        let n = {
                            _bufferIndex: -1,
                            _index: 0,
                            line: (r && r.line) || 1,
                            column: (r && r.column) || 1,
                            offset: (r && r.offset) || 0,
                          },
                          a = {},
                          i = [],
                          o = [],
                          s = [],
                          l = {
                            attempt: f(function (e, t) {
                              m(e, t.from);
                            }),
                            check: f(h),
                            consume: function (e) {
                              en(e)
                                ? (n.line++,
                                  (n.column = 1),
                                  (n.offset += -3 === e ? 2 : 1),
                                  g())
                                : -1 !== e && (n.column++, n.offset++),
                                n._bufferIndex < 0
                                  ? n._index++
                                  : (n._bufferIndex++,
                                    n._bufferIndex === o[n._index].length &&
                                      ((n._bufferIndex = -1), n._index++)),
                                (c.previous = e);
                            },
                            enter: function (e, t) {
                              let r = t || {};
                              return (
                                (r.type = e),
                                (r.start = d()),
                                c.events.push(["enter", r, c]),
                                s.push(r),
                                r
                              );
                            },
                            exit: function (e) {
                              let t = s.pop();
                              return (
                                (t.end = d()), c.events.push(["exit", t, c]), t
                              );
                            },
                            interrupt: f(h, { interrupt: !0 }),
                          },
                          c = {
                            code: null,
                            containerState: {},
                            defineSkip: function (e) {
                              (a[e.line] = e.column), g();
                            },
                            events: [],
                            now: d,
                            parser: e,
                            previous: null,
                            sliceSerialize: function (e, t) {
                              return (function (e, t) {
                                let r,
                                  n = -1,
                                  a = [];
                                for (; ++n < e.length; ) {
                                  let i;
                                  let o = e[n];
                                  if ("string" == typeof o) i = o;
                                  else
                                    switch (o) {
                                      case -5:
                                        i = "\r";
                                        break;
                                      case -4:
                                        i = "\n";
                                        break;
                                      case -3:
                                        i = "\r\n";
                                        break;
                                      case -2:
                                        i = t ? " " : "	";
                                        break;
                                      case -1:
                                        if (!t && r) continue;
                                        i = " ";
                                        break;
                                      default:
                                        i = String.fromCharCode(o);
                                    }
                                  (r = -2 === o), a.push(i);
                                }
                                return a.join("");
                              })(p(e), t);
                            },
                            sliceStream: p,
                            write: function (e) {
                              return ((o = z(o, e)),
                              (function () {
                                let e;
                                for (; n._index < o.length; ) {
                                  let r = o[n._index];
                                  if ("string" == typeof r)
                                    for (
                                      e = n._index,
                                        n._bufferIndex < 0 &&
                                          (n._bufferIndex = 0);
                                      n._index === e &&
                                      n._bufferIndex < r.length;

                                    ) {
                                      var t;
                                      (t = r.charCodeAt(n._bufferIndex)),
                                        (u = u(t));
                                    }
                                  else u = u(r);
                                }
                              })(),
                              null !== o[o.length - 1])
                                ? []
                                : (m(t, 0),
                                  (c.events = eQ(i, c.events, c)),
                                  c.events);
                            },
                          },
                          u = t.tokenize.call(c, l);
                        return t.resolveAll && i.push(t), c;
                        function p(e) {
                          return (function (e, t) {
                            let r;
                            let n = t.start._index,
                              a = t.start._bufferIndex,
                              i = t.end._index,
                              o = t.end._bufferIndex;
                            if (n === i) r = [e[n].slice(a, o)];
                            else {
                              if (((r = e.slice(n, i)), a > -1)) {
                                let e = r[0];
                                "string" == typeof e
                                  ? (r[0] = e.slice(a))
                                  : r.shift();
                              }
                              o > 0 && r.push(e[i].slice(0, o));
                            }
                            return r;
                          })(o, e);
                        }
                        function d() {
                          let {
                            _bufferIndex: e,
                            _index: t,
                            line: r,
                            column: a,
                            offset: i,
                          } = n;
                          return {
                            _bufferIndex: e,
                            _index: t,
                            line: r,
                            column: a,
                            offset: i,
                          };
                        }
                        function h(e, t) {
                          t.restore();
                        }
                        function f(e, t) {
                          return function (r, a, i) {
                            let o, u, p, h;
                            return Array.isArray(r)
                              ? f(r)
                              : "tokenize" in r
                              ? f([r])
                              : function (e) {
                                  let t = null !== e && r[e],
                                    n = null !== e && r.null;
                                  return f([
                                    ...(Array.isArray(t) ? t : t ? [t] : []),
                                    ...(Array.isArray(n) ? n : n ? [n] : []),
                                  ])(e);
                                };
                            function f(e) {
                              return ((o = e), (u = 0), 0 === e.length)
                                ? i
                                : m(e[u]);
                            }
                            function m(e) {
                              return function (r) {
                                return ((h = (function () {
                                  let e = d(),
                                    t = c.previous,
                                    r = c.currentConstruct,
                                    a = c.events.length,
                                    i = Array.from(s);
                                  return {
                                    from: a,
                                    restore: function () {
                                      (n = e),
                                        (c.previous = t),
                                        (c.currentConstruct = r),
                                        (c.events.length = a),
                                        (s = i),
                                        g();
                                    },
                                  };
                                })()),
                                (p = e),
                                e.partial || (c.currentConstruct = e),
                                e.name &&
                                  c.parser.constructs.disable.null.includes(
                                    e.name
                                  ))
                                  ? T(r)
                                  : e.tokenize.call(
                                      t
                                        ? Object.assign(Object.create(c), t)
                                        : c,
                                      l,
                                      E,
                                      T
                                    )(r);
                              };
                            }
                            function E(t) {
                              return e(p, h), a;
                            }
                            function T(e) {
                              return (h.restore(), ++u < o.length)
                                ? m(o[u])
                                : i;
                            }
                          };
                        }
                        function m(e, t) {
                          e.resolveAll && !i.includes(e) && i.push(e),
                            e.resolve &&
                              V(
                                c.events,
                                t,
                                c.events.length - t,
                                e.resolve(c.events.slice(t), c)
                              ),
                            e.resolveTo &&
                              (c.events = e.resolveTo(c.events, c));
                        }
                        function g() {
                          n.line in a &&
                            n.column < 2 &&
                            ((n.column = a[n.line]),
                            (n.offset += a[n.line] - 1));
                        }
                      })(t, e, r);
                    };
                  }
                })(i)
                  .document()
                  .write(
                    ((s = 1),
                    (l = ""),
                    (c = !0),
                    function (e, t, r) {
                      let n, a, i, u, p;
                      let d = [];
                      for (
                        e =
                          l +
                          ("string" == typeof e
                            ? e.toString()
                            : new TextDecoder(t || void 0).decode(e)),
                          i = 0,
                          l = "",
                          c && (65279 === e.charCodeAt(0) && i++, (c = void 0));
                        i < e.length;

                      ) {
                        if (
                          ((tn.lastIndex = i),
                          (u =
                            (n = tn.exec(e)) && void 0 !== n.index
                              ? n.index
                              : e.length),
                          (p = e.charCodeAt(u)),
                          !n)
                        ) {
                          l = e.slice(i);
                          break;
                        }
                        if (10 === p && i === u && o) d.push(-3), (o = void 0);
                        else
                          switch (
                            (o && (d.push(-5), (o = void 0)),
                            i < u && (d.push(e.slice(i, u)), (s += u - i)),
                            p)
                          ) {
                            case 0:
                              d.push(65533), s++;
                              break;
                            case 9:
                              for (
                                a = 4 * Math.ceil(s / 4), d.push(-2);
                                s++ < a;

                              )
                                d.push(-1);
                              break;
                            case 10:
                              d.push(-4), (s = 1);
                              break;
                            default:
                              (o = !0), (s = 1);
                          }
                        i = u + 1;
                      }
                      return (
                        r && (o && d.push(-5), l && d.push(l), d.push(null)), d
                      );
                    })(r, a, !0)
                  )
              )
            )
          );
        };
      }
      var tp = r(2835);
      function td(e) {
        let t = [],
          r = -1,
          n = 0,
          a = 0;
        for (; ++r < e.length; ) {
          let i = e.charCodeAt(r),
            o = "";
          if (37 === i && $(e.charCodeAt(r + 1)) && $(e.charCodeAt(r + 2)))
            a = 2;
          else if (i < 128)
            /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(i)) ||
              (o = String.fromCharCode(i));
          else if (i > 55295 && i < 57344) {
            let t = e.charCodeAt(r + 1);
            i < 56320 && t > 56319 && t < 57344
              ? ((o = String.fromCharCode(i, t)), (a = 1))
              : (o = "�");
          } else o = String.fromCharCode(i);
          o &&
            (t.push(e.slice(n, r), encodeURIComponent(o)),
            (n = r + a + 1),
            (o = "")),
            a && ((r += a), (a = 0));
        }
        return t.join("") + e.slice(n);
      }
      function th(e, t) {
        let r = [{ type: "text", value: "↩" }];
        return (
          t > 1 &&
            r.push({
              type: "element",
              tagName: "sup",
              properties: {},
              children: [{ type: "text", value: String(t) }],
            }),
          r
        );
      }
      function tf(e, t) {
        return "Back to reference " + (e + 1) + (t > 1 ? "-" + t : "");
      }
      var tm = r(7826);
      function tg(e, t) {
        let r = t.referenceType,
          n = "]";
        if (
          ("collapsed" === r
            ? (n += "[]")
            : "full" === r && (n += "[" + (t.label || t.identifier) + "]"),
          "imageReference" === t.type)
        )
          return [{ type: "text", value: "![" + t.alt + n }];
        let a = e.all(t),
          i = a[0];
        i && "text" === i.type
          ? (i.value = "[" + i.value)
          : a.unshift({ type: "text", value: "[" });
        let o = a[a.length - 1];
        return (
          o && "text" === o.type
            ? (o.value += n)
            : a.push({ type: "text", value: n }),
          a
        );
      }
      function tE(e) {
        let t = e.spread;
        return null == t ? e.children.length > 1 : t;
      }
      function tT(e, t, r) {
        let n = 0,
          a = e.length;
        if (t) {
          let t = e.codePointAt(n);
          for (; 9 === t || 32 === t; ) n++, (t = e.codePointAt(n));
        }
        if (r) {
          let t = e.codePointAt(a - 1);
          for (; 9 === t || 32 === t; ) a--, (t = e.codePointAt(a - 1));
        }
        return a > n ? e.slice(n, a) : "";
      }
      let tA = {
        blockquote: function (e, t) {
          let r = {
            type: "element",
            tagName: "blockquote",
            properties: {},
            children: e.wrap(e.all(t), !0),
          };
          return e.patch(t, r), e.applyData(t, r);
        },
        break: function (e, t) {
          let r = {
            type: "element",
            tagName: "br",
            properties: {},
            children: [],
          };
          return (
            e.patch(t, r), [e.applyData(t, r), { type: "text", value: "\n" }]
          );
        },
        code: function (e, t) {
          let r = t.value ? t.value + "\n" : "",
            n = {};
          t.lang && (n.className = ["language-" + t.lang]);
          let a = {
            type: "element",
            tagName: "code",
            properties: n,
            children: [{ type: "text", value: r }],
          };
          return (
            t.meta && (a.data = { meta: t.meta }),
            e.patch(t, a),
            (a = {
              type: "element",
              tagName: "pre",
              properties: {},
              children: [(a = e.applyData(t, a))],
            }),
            e.patch(t, a),
            a
          );
        },
        delete: function (e, t) {
          let r = {
            type: "element",
            tagName: "del",
            properties: {},
            children: e.all(t),
          };
          return e.patch(t, r), e.applyData(t, r);
        },
        emphasis: function (e, t) {
          let r = {
            type: "element",
            tagName: "em",
            properties: {},
            children: e.all(t),
          };
          return e.patch(t, r), e.applyData(t, r);
        },
        footnoteReference: function (e, t) {
          let r;
          let n =
              "string" == typeof e.options.clobberPrefix
                ? e.options.clobberPrefix
                : "user-content-",
            a = String(t.identifier).toUpperCase(),
            i = td(a.toLowerCase()),
            o = e.footnoteOrder.indexOf(a),
            s = e.footnoteCounts.get(a);
          void 0 === s
            ? ((s = 0), e.footnoteOrder.push(a), (r = e.footnoteOrder.length))
            : (r = o + 1),
            (s += 1),
            e.footnoteCounts.set(a, s);
          let l = {
            type: "element",
            tagName: "a",
            properties: {
              href: "#" + n + "fn-" + i,
              id: n + "fnref-" + i + (s > 1 ? "-" + s : ""),
              dataFootnoteRef: !0,
              ariaDescribedBy: ["footnote-label"],
            },
            children: [{ type: "text", value: String(r) }],
          };
          e.patch(t, l);
          let c = {
            type: "element",
            tagName: "sup",
            properties: {},
            children: [l],
          };
          return e.patch(t, c), e.applyData(t, c);
        },
        heading: function (e, t) {
          let r = {
            type: "element",
            tagName: "h" + t.depth,
            properties: {},
            children: e.all(t),
          };
          return e.patch(t, r), e.applyData(t, r);
        },
        html: function (e, t) {
          if (e.options.allowDangerousHtml) {
            let r = { type: "raw", value: t.value };
            return e.patch(t, r), e.applyData(t, r);
          }
        },
        imageReference: function (e, t) {
          let r = String(t.identifier).toUpperCase(),
            n = e.definitionById.get(r);
          if (!n) return tg(e, t);
          let a = { src: td(n.url || ""), alt: t.alt };
          null !== n.title && void 0 !== n.title && (a.title = n.title);
          let i = {
            type: "element",
            tagName: "img",
            properties: a,
            children: [],
          };
          return e.patch(t, i), e.applyData(t, i);
        },
        image: function (e, t) {
          let r = { src: td(t.url) };
          null !== t.alt && void 0 !== t.alt && (r.alt = t.alt),
            null !== t.title && void 0 !== t.title && (r.title = t.title);
          let n = {
            type: "element",
            tagName: "img",
            properties: r,
            children: [],
          };
          return e.patch(t, n), e.applyData(t, n);
        },
        inlineCode: function (e, t) {
          let r = { type: "text", value: t.value.replace(/\r?\n|\r/g, " ") };
          e.patch(t, r);
          let n = {
            type: "element",
            tagName: "code",
            properties: {},
            children: [r],
          };
          return e.patch(t, n), e.applyData(t, n);
        },
        linkReference: function (e, t) {
          let r = String(t.identifier).toUpperCase(),
            n = e.definitionById.get(r);
          if (!n) return tg(e, t);
          let a = { href: td(n.url || "") };
          null !== n.title && void 0 !== n.title && (a.title = n.title);
          let i = {
            type: "element",
            tagName: "a",
            properties: a,
            children: e.all(t),
          };
          return e.patch(t, i), e.applyData(t, i);
        },
        link: function (e, t) {
          let r = { href: td(t.url) };
          null !== t.title && void 0 !== t.title && (r.title = t.title);
          let n = {
            type: "element",
            tagName: "a",
            properties: r,
            children: e.all(t),
          };
          return e.patch(t, n), e.applyData(t, n);
        },
        listItem: function (e, t, r) {
          let n = e.all(t),
            a = r
              ? (function (e) {
                  let t = !1;
                  if ("list" === e.type) {
                    t = e.spread || !1;
                    let r = e.children,
                      n = -1;
                    for (; !t && ++n < r.length; ) t = tE(r[n]);
                  }
                  return t;
                })(r)
              : tE(t),
            i = {},
            o = [];
          if ("boolean" == typeof t.checked) {
            let e;
            let r = n[0];
            r && "element" === r.type && "p" === r.tagName
              ? (e = r)
              : ((e = {
                  type: "element",
                  tagName: "p",
                  properties: {},
                  children: [],
                }),
                n.unshift(e)),
              e.children.length > 0 &&
                e.children.unshift({ type: "text", value: " " }),
              e.children.unshift({
                type: "element",
                tagName: "input",
                properties: {
                  type: "checkbox",
                  checked: t.checked,
                  disabled: !0,
                },
                children: [],
              }),
              (i.className = ["task-list-item"]);
          }
          let s = -1;
          for (; ++s < n.length; ) {
            let e = n[s];
            (a || 0 !== s || "element" !== e.type || "p" !== e.tagName) &&
              o.push({ type: "text", value: "\n" }),
              "element" !== e.type || "p" !== e.tagName || a
                ? o.push(e)
                : o.push(...e.children);
          }
          let l = n[n.length - 1];
          l &&
            (a || "element" !== l.type || "p" !== l.tagName) &&
            o.push({ type: "text", value: "\n" });
          let c = {
            type: "element",
            tagName: "li",
            properties: i,
            children: o,
          };
          return e.patch(t, c), e.applyData(t, c);
        },
        list: function (e, t) {
          let r = {},
            n = e.all(t),
            a = -1;
          for (
            "number" == typeof t.start && 1 !== t.start && (r.start = t.start);
            ++a < n.length;

          ) {
            let e = n[a];
            if (
              "element" === e.type &&
              "li" === e.tagName &&
              e.properties &&
              Array.isArray(e.properties.className) &&
              e.properties.className.includes("task-list-item")
            ) {
              r.className = ["contains-task-list"];
              break;
            }
          }
          let i = {
            type: "element",
            tagName: t.ordered ? "ol" : "ul",
            properties: r,
            children: e.wrap(n, !0),
          };
          return e.patch(t, i), e.applyData(t, i);
        },
        paragraph: function (e, t) {
          let r = {
            type: "element",
            tagName: "p",
            properties: {},
            children: e.all(t),
          };
          return e.patch(t, r), e.applyData(t, r);
        },
        root: function (e, t) {
          let r = { type: "root", children: e.wrap(e.all(t)) };
          return e.patch(t, r), e.applyData(t, r);
        },
        strong: function (e, t) {
          let r = {
            type: "element",
            tagName: "strong",
            properties: {},
            children: e.all(t),
          };
          return e.patch(t, r), e.applyData(t, r);
        },
        table: function (e, t) {
          let r = e.all(t),
            n = r.shift(),
            a = [];
          if (n) {
            let r = {
              type: "element",
              tagName: "thead",
              properties: {},
              children: e.wrap([n], !0),
            };
            e.patch(t.children[0], r), a.push(r);
          }
          if (r.length > 0) {
            let n = {
                type: "element",
                tagName: "tbody",
                properties: {},
                children: e.wrap(r, !0),
              },
              i = (0, T.Pk)(t.children[1]),
              o = (0, T.rb)(t.children[t.children.length - 1]);
            i && o && (n.position = { start: i, end: o }), a.push(n);
          }
          let i = {
            type: "element",
            tagName: "table",
            properties: {},
            children: e.wrap(a, !0),
          };
          return e.patch(t, i), e.applyData(t, i);
        },
        tableCell: function (e, t) {
          let r = {
            type: "element",
            tagName: "td",
            properties: {},
            children: e.all(t),
          };
          return e.patch(t, r), e.applyData(t, r);
        },
        tableRow: function (e, t, r) {
          let n = r ? r.children : void 0,
            a = 0 === (n ? n.indexOf(t) : 1) ? "th" : "td",
            i = r && "table" === r.type ? r.align : void 0,
            o = i ? i.length : t.children.length,
            s = -1,
            l = [];
          for (; ++s < o; ) {
            let r = t.children[s],
              n = {},
              o = i ? i[s] : void 0;
            o && (n.align = o);
            let c = {
              type: "element",
              tagName: a,
              properties: n,
              children: [],
            };
            r &&
              ((c.children = e.all(r)), e.patch(r, c), (c = e.applyData(r, c))),
              l.push(c);
          }
          let c = {
            type: "element",
            tagName: "tr",
            properties: {},
            children: e.wrap(l, !0),
          };
          return e.patch(t, c), e.applyData(t, c);
        },
        text: function (e, t) {
          let r = {
            type: "text",
            value: (function (e) {
              let t = String(e),
                r = /\r?\n|\r/g,
                n = r.exec(t),
                a = 0,
                i = [];
              for (; n; )
                i.push(tT(t.slice(a, n.index), a > 0, !0), n[0]),
                  (a = n.index + n[0].length),
                  (n = r.exec(t));
              return i.push(tT(t.slice(a), a > 0, !1)), i.join("");
            })(String(t.value)),
          };
          return e.patch(t, r), e.applyData(t, r);
        },
        thematicBreak: function (e, t) {
          let r = {
            type: "element",
            tagName: "hr",
            properties: {},
            children: [],
          };
          return e.patch(t, r), e.applyData(t, r);
        },
        toml: tb,
        yaml: tb,
        definition: tb,
        footnoteDefinition: tb,
      };
      function tb() {}
      let tD = {}.hasOwnProperty,
        ty = {};
      function t_(e, t) {
        e.position && (t.position = (0, T.FK)(e));
      }
      function tS(e, t) {
        let r = t;
        if (e && e.data) {
          let t = e.data.hName,
            n = e.data.hChildren,
            a = e.data.hProperties;
          "string" == typeof t &&
            ("element" === r.type
              ? (r.tagName = t)
              : (r = {
                  type: "element",
                  tagName: t,
                  properties: {},
                  children: "children" in r ? r.children : [r],
                })),
            "element" === r.type &&
              a &&
              Object.assign(r.properties, (0, tp.ZP)(a)),
            "children" in r && r.children && null != n && (r.children = n);
        }
        return r;
      }
      function tC(e, t) {
        let r = [],
          n = -1;
        for (t && r.push({ type: "text", value: "\n" }); ++n < e.length; )
          n && r.push({ type: "text", value: "\n" }), r.push(e[n]);
        return t && e.length > 0 && r.push({ type: "text", value: "\n" }), r;
      }
      function tk(e) {
        let t = 0,
          r = e.charCodeAt(t);
        for (; 9 === r || 32 === r; ) t++, (r = e.charCodeAt(t));
        return e.slice(t);
      }
      function tN(e, t) {
        let r = (function (e, t) {
            let r = t || ty,
              n = new Map(),
              a = new Map(),
              i = {
                all: function (e) {
                  let t = [];
                  if ("children" in e) {
                    let r = e.children,
                      n = -1;
                    for (; ++n < r.length; ) {
                      let a = i.one(r[n], e);
                      if (a) {
                        if (
                          n &&
                          "break" === r[n - 1].type &&
                          (Array.isArray(a) ||
                            "text" !== a.type ||
                            (a.value = tk(a.value)),
                          !Array.isArray(a) && "element" === a.type)
                        ) {
                          let e = a.children[0];
                          e && "text" === e.type && (e.value = tk(e.value));
                        }
                        Array.isArray(a) ? t.push(...a) : t.push(a);
                      }
                    }
                  }
                  return t;
                },
                applyData: tS,
                definitionById: n,
                footnoteById: a,
                footnoteCounts: new Map(),
                footnoteOrder: [],
                handlers: { ...tA, ...r.handlers },
                one: function (e, t) {
                  let r = e.type,
                    n = i.handlers[r];
                  if (tD.call(i.handlers, r) && n) return n(i, e, t);
                  if (
                    i.options.passThrough &&
                    i.options.passThrough.includes(r)
                  ) {
                    if ("children" in e) {
                      let { children: t, ...r } = e,
                        n = (0, tp.ZP)(r);
                      return (n.children = i.all(e)), n;
                    }
                    return (0, tp.ZP)(e);
                  }
                  return (
                    i.options.unknownHandler ||
                    function (e, t) {
                      let r = t.data || {},
                        n =
                          "value" in t &&
                          !(
                            tD.call(r, "hProperties") || tD.call(r, "hChildren")
                          )
                            ? { type: "text", value: t.value }
                            : {
                                type: "element",
                                tagName: "div",
                                properties: {},
                                children: e.all(t),
                              };
                      return e.patch(t, n), e.applyData(t, n);
                    }
                  )(i, e, t);
                },
                options: r,
                patch: t_,
                wrap: tC,
              };
            return (
              (0, tm.Vn)(e, function (e) {
                if (
                  "definition" === e.type ||
                  "footnoteDefinition" === e.type
                ) {
                  let t = "definition" === e.type ? n : a,
                    r = String(e.identifier).toUpperCase();
                  t.has(r) || t.set(r, e);
                }
              }),
              i
            );
          })(e, t),
          n = r.one(e, void 0),
          i = (function (e) {
            let t =
                "string" == typeof e.options.clobberPrefix
                  ? e.options.clobberPrefix
                  : "user-content-",
              r = e.options.footnoteBackContent || th,
              n = e.options.footnoteBackLabel || tf,
              a = e.options.footnoteLabel || "Footnotes",
              i = e.options.footnoteLabelTagName || "h2",
              o = e.options.footnoteLabelProperties || {
                className: ["sr-only"],
              },
              s = [],
              l = -1;
            for (; ++l < e.footnoteOrder.length; ) {
              let a = e.footnoteById.get(e.footnoteOrder[l]);
              if (!a) continue;
              let i = e.all(a),
                o = String(a.identifier).toUpperCase(),
                c = td(o.toLowerCase()),
                u = 0,
                p = [],
                d = e.footnoteCounts.get(o);
              for (; void 0 !== d && ++u <= d; ) {
                p.length > 0 && p.push({ type: "text", value: " " });
                let e = "string" == typeof r ? r : r(l, u);
                "string" == typeof e && (e = { type: "text", value: e }),
                  p.push({
                    type: "element",
                    tagName: "a",
                    properties: {
                      href: "#" + t + "fnref-" + c + (u > 1 ? "-" + u : ""),
                      dataFootnoteBackref: "",
                      ariaLabel: "string" == typeof n ? n : n(l, u),
                      className: ["data-footnote-backref"],
                    },
                    children: Array.isArray(e) ? e : [e],
                  });
              }
              let h = i[i.length - 1];
              if (h && "element" === h.type && "p" === h.tagName) {
                let e = h.children[h.children.length - 1];
                e && "text" === e.type
                  ? (e.value += " ")
                  : h.children.push({ type: "text", value: " " }),
                  h.children.push(...p);
              } else i.push(...p);
              let f = {
                type: "element",
                tagName: "li",
                properties: { id: t + "fn-" + c },
                children: e.wrap(i, !0),
              };
              e.patch(a, f), s.push(f);
            }
            if (0 !== s.length)
              return {
                type: "element",
                tagName: "section",
                properties: { dataFootnotes: !0, className: ["footnotes"] },
                children: [
                  {
                    type: "element",
                    tagName: i,
                    properties: { ...(0, tp.ZP)(o), id: "footnote-label" },
                    children: [{ type: "text", value: a }],
                  },
                  { type: "text", value: "\n" },
                  {
                    type: "element",
                    tagName: "ol",
                    properties: {},
                    children: e.wrap(s, !0),
                  },
                  { type: "text", value: "\n" },
                ],
              };
          })(r),
          o = Array.isArray(n)
            ? { type: "root", children: n }
            : n || { type: "root", children: [] };
        return (
          i &&
            ((0, a.ok)("children" in o),
            o.children.push({ type: "text", value: "\n" }, i)),
          o
        );
      }
      function tI(e, t) {
        return e && "run" in e
          ? async function (r, n) {
              let a = tN(r, { file: n, ...t });
              await e.run(a, n);
            }
          : function (r, n) {
              return tN(r, { file: n, ...(e || t) });
            };
      }
      function tv(e) {
        if (e) throw e;
      }
      var tO = r(4470);
      function tR(e) {
        if ("object" != typeof e || null === e) return !1;
        let t = Object.getPrototypeOf(e);
        return (
          (null === t ||
            t === Object.prototype ||
            null === Object.getPrototypeOf(t)) &&
          !(Symbol.toStringTag in e) &&
          !(Symbol.iterator in e)
        );
      }
      let tL = {
        basename: function (e, t) {
          let r;
          if (void 0 !== t && "string" != typeof t)
            throw TypeError('"ext" argument must be a string');
          tx(e);
          let n = 0,
            a = -1,
            i = e.length;
          if (void 0 === t || 0 === t.length || t.length > e.length) {
            for (; i--; )
              if (47 === e.codePointAt(i)) {
                if (r) {
                  n = i + 1;
                  break;
                }
              } else a < 0 && ((r = !0), (a = i + 1));
            return a < 0 ? "" : e.slice(n, a);
          }
          if (t === e) return "";
          let o = -1,
            s = t.length - 1;
          for (; i--; )
            if (47 === e.codePointAt(i)) {
              if (r) {
                n = i + 1;
                break;
              }
            } else
              o < 0 && ((r = !0), (o = i + 1)),
                s > -1 &&
                  (e.codePointAt(i) === t.codePointAt(s--)
                    ? s < 0 && (a = i)
                    : ((s = -1), (a = o)));
          return n === a ? (a = o) : a < 0 && (a = e.length), e.slice(n, a);
        },
        dirname: function (e) {
          let t;
          if ((tx(e), 0 === e.length)) return ".";
          let r = -1,
            n = e.length;
          for (; --n; )
            if (47 === e.codePointAt(n)) {
              if (t) {
                r = n;
                break;
              }
            } else t || (t = !0);
          return r < 0
            ? 47 === e.codePointAt(0)
              ? "/"
              : "."
            : 1 === r && 47 === e.codePointAt(0)
            ? "//"
            : e.slice(0, r);
        },
        extname: function (e) {
          let t;
          tx(e);
          let r = e.length,
            n = -1,
            a = 0,
            i = -1,
            o = 0;
          for (; r--; ) {
            let s = e.codePointAt(r);
            if (47 === s) {
              if (t) {
                a = r + 1;
                break;
              }
              continue;
            }
            n < 0 && ((t = !0), (n = r + 1)),
              46 === s
                ? i < 0
                  ? (i = r)
                  : 1 !== o && (o = 1)
                : i > -1 && (o = -1);
          }
          return i < 0 ||
            n < 0 ||
            0 === o ||
            (1 === o && i === n - 1 && i === a + 1)
            ? ""
            : e.slice(i, n);
        },
        join: function (...e) {
          let t,
            r = -1;
          for (; ++r < e.length; )
            tx(e[r]), e[r] && (t = void 0 === t ? e[r] : t + "/" + e[r]);
          return void 0 === t
            ? "."
            : (function (e) {
                tx(e);
                let t = 47 === e.codePointAt(0),
                  r = (function (e, t) {
                    let r,
                      n,
                      a = "",
                      i = 0,
                      o = -1,
                      s = 0,
                      l = -1;
                    for (; ++l <= e.length; ) {
                      if (l < e.length) r = e.codePointAt(l);
                      else if (47 === r) break;
                      else r = 47;
                      if (47 === r) {
                        if (o === l - 1 || 1 === s);
                        else if (o !== l - 1 && 2 === s) {
                          if (
                            a.length < 2 ||
                            2 !== i ||
                            46 !== a.codePointAt(a.length - 1) ||
                            46 !== a.codePointAt(a.length - 2)
                          ) {
                            if (a.length > 2) {
                              if ((n = a.lastIndexOf("/")) !== a.length - 1) {
                                n < 0
                                  ? ((a = ""), (i = 0))
                                  : (i =
                                      (a = a.slice(0, n)).length -
                                      1 -
                                      a.lastIndexOf("/")),
                                  (o = l),
                                  (s = 0);
                                continue;
                              }
                            } else if (a.length > 0) {
                              (a = ""), (i = 0), (o = l), (s = 0);
                              continue;
                            }
                          }
                          t && ((a = a.length > 0 ? a + "/.." : ".."), (i = 2));
                        } else
                          a.length > 0
                            ? (a += "/" + e.slice(o + 1, l))
                            : (a = e.slice(o + 1, l)),
                            (i = l - o - 1);
                        (o = l), (s = 0);
                      } else 46 === r && s > -1 ? s++ : (s = -1);
                    }
                    return a;
                  })(e, !t);
                return (
                  0 !== r.length || t || (r = "."),
                  r.length > 0 &&
                    47 === e.codePointAt(e.length - 1) &&
                    (r += "/"),
                  t ? "/" + r : r
                );
              })(t);
        },
        sep: "/",
      };
      function tx(e) {
        if ("string" != typeof e)
          throw TypeError(
            "Path must be a string. Received " + JSON.stringify(e)
          );
      }
      let tw = {
        cwd: function () {
          return "/";
        },
      };
      function tP(e) {
        return !!(
          null !== e &&
          "object" == typeof e &&
          "href" in e &&
          e.href &&
          "protocol" in e &&
          e.protocol &&
          void 0 === e.auth
        );
      }
      let tM = ["history", "path", "basename", "stem", "extname", "dirname"];
      class tB {
        constructor(e) {
          let t, r;
          (t = e
            ? tP(e)
              ? { path: e }
              : "string" == typeof e ||
                (e &&
                  "object" == typeof e &&
                  "byteLength" in e &&
                  "byteOffset" in e)
              ? { value: e }
              : e
            : {}),
            (this.cwd = "cwd" in t ? "" : tw.cwd()),
            (this.data = {}),
            (this.history = []),
            (this.messages = []),
            this.value,
            this.map,
            this.result,
            this.stored;
          let n = -1;
          for (; ++n < tM.length; ) {
            let e = tM[n];
            e in t &&
              void 0 !== t[e] &&
              null !== t[e] &&
              (this[e] = "history" === e ? [...t[e]] : t[e]);
          }
          for (r in t) tM.includes(r) || (this[r] = t[r]);
        }
        get basename() {
          return "string" == typeof this.path ? tL.basename(this.path) : void 0;
        }
        set basename(e) {
          tU(e, "basename"),
            tF(e, "basename"),
            (this.path = tL.join(this.dirname || "", e));
        }
        get dirname() {
          return "string" == typeof this.path ? tL.dirname(this.path) : void 0;
        }
        set dirname(e) {
          tH(this.basename, "dirname"),
            (this.path = tL.join(e || "", this.basename));
        }
        get extname() {
          return "string" == typeof this.path ? tL.extname(this.path) : void 0;
        }
        set extname(e) {
          if ((tF(e, "extname"), tH(this.dirname, "extname"), e)) {
            if (46 !== e.codePointAt(0))
              throw Error("`extname` must start with `.`");
            if (e.includes(".", 1))
              throw Error("`extname` cannot contain multiple dots");
          }
          this.path = tL.join(this.dirname, this.stem + (e || ""));
        }
        get path() {
          return this.history[this.history.length - 1];
        }
        set path(e) {
          tP(e) &&
            (e = (function (e) {
              if ("string" == typeof e) e = new URL(e);
              else if (!tP(e)) {
                let t = TypeError(
                  'The "path" argument must be of type string or an instance of URL. Received `' +
                    e +
                    "`"
                );
                throw ((t.code = "ERR_INVALID_ARG_TYPE"), t);
              }
              if ("file:" !== e.protocol) {
                let e = TypeError("The URL must be of scheme file");
                throw ((e.code = "ERR_INVALID_URL_SCHEME"), e);
              }
              return (function (e) {
                if ("" !== e.hostname) {
                  let e = TypeError(
                    'File URL host must be "localhost" or empty on darwin'
                  );
                  throw ((e.code = "ERR_INVALID_FILE_URL_HOST"), e);
                }
                let t = e.pathname,
                  r = -1;
                for (; ++r < t.length; )
                  if (37 === t.codePointAt(r) && 50 === t.codePointAt(r + 1)) {
                    let e = t.codePointAt(r + 2);
                    if (70 === e || 102 === e) {
                      let e = TypeError(
                        "File URL path must not include encoded / characters"
                      );
                      throw ((e.code = "ERR_INVALID_FILE_URL_PATH"), e);
                    }
                  }
                return decodeURIComponent(t);
              })(e);
            })(e)),
            tU(e, "path"),
            this.path !== e && this.history.push(e);
        }
        get stem() {
          return "string" == typeof this.path
            ? tL.basename(this.path, this.extname)
            : void 0;
        }
        set stem(e) {
          tU(e, "stem"),
            tF(e, "stem"),
            (this.path = tL.join(this.dirname || "", e + (this.extname || "")));
        }
        fail(e, t, r) {
          let n = this.message(e, t, r);
          throw ((n.fatal = !0), n);
        }
        info(e, t, r) {
          let n = this.message(e, t, r);
          return (n.fatal = void 0), n;
        }
        message(e, t, r) {
          let n = new _(e, t, r);
          return (
            this.path &&
              ((n.name = this.path + ":" + n.name), (n.file = this.path)),
            (n.fatal = !1),
            this.messages.push(n),
            n
          );
        }
        toString(e) {
          return void 0 === this.value
            ? ""
            : "string" == typeof this.value
            ? this.value
            : new TextDecoder(e || void 0).decode(this.value);
        }
      }
      function tF(e, t) {
        if (e && e.includes(tL.sep))
          throw Error(
            "`" + t + "` cannot be a path: did not expect `" + tL.sep + "`"
          );
      }
      function tU(e, t) {
        if (!e) throw Error("`" + t + "` cannot be empty");
      }
      function tH(e, t) {
        if (!e)
          throw Error("Setting `" + t + "` requires `path` to be set too");
      }
      let tq = function (e) {
          let t = this.constructor.prototype,
            r = t[e],
            n = function () {
              return r.apply(n, arguments);
            };
          return Object.setPrototypeOf(n, t), n;
        },
        tG = {}.hasOwnProperty;
      class tY extends tq {
        constructor() {
          super("copy"),
            (this.Compiler = void 0),
            (this.Parser = void 0),
            (this.attachers = []),
            (this.compiler = void 0),
            (this.freezeIndex = -1),
            (this.frozen = void 0),
            (this.namespace = {}),
            (this.parser = void 0),
            (this.transformers = (function () {
              let e = [],
                t = {
                  run: function (...t) {
                    let r = -1,
                      n = t.pop();
                    if ("function" != typeof n)
                      throw TypeError(
                        "Expected function as last argument, not " + n
                      );
                    (function a(i, ...o) {
                      let s = e[++r],
                        l = -1;
                      if (i) {
                        n(i);
                        return;
                      }
                      for (; ++l < t.length; )
                        (null === o[l] || void 0 === o[l]) && (o[l] = t[l]);
                      (t = o),
                        s
                          ? (function (e, t) {
                              let r;
                              return function (...t) {
                                let i;
                                let o = e.length > t.length;
                                o && t.push(n);
                                try {
                                  i = e.apply(this, t);
                                } catch (e) {
                                  if (o && r) throw e;
                                  return n(e);
                                }
                                o ||
                                  (i && i.then && "function" == typeof i.then
                                    ? i.then(a, n)
                                    : i instanceof Error
                                    ? n(i)
                                    : a(i));
                              };
                              function n(e, ...a) {
                                r || ((r = !0), t(e, ...a));
                              }
                              function a(e) {
                                n(null, e);
                              }
                            })(
                              s,
                              a
                            )(...o)
                          : n(null, ...o);
                    })(null, ...t);
                  },
                  use: function (r) {
                    if ("function" != typeof r)
                      throw TypeError(
                        "Expected `middelware` to be a function, not " + r
                      );
                    return e.push(r), t;
                  },
                };
              return t;
            })());
        }
        copy() {
          let e = new tY(),
            t = -1;
          for (; ++t < this.attachers.length; ) {
            let r = this.attachers[t];
            e.use(...r);
          }
          return e.data(tO(!0, {}, this.namespace)), e;
        }
        data(e, t) {
          return "string" == typeof e
            ? 2 == arguments.length
              ? (tW("data", this.frozen), (this.namespace[e] = t), this)
              : (tG.call(this.namespace, e) && this.namespace[e]) || void 0
            : e
            ? (tW("data", this.frozen), (this.namespace = e), this)
            : this.namespace;
        }
        freeze() {
          if (this.frozen) return this;
          for (; ++this.freezeIndex < this.attachers.length; ) {
            let [e, ...t] = this.attachers[this.freezeIndex];
            if (!1 === t[0]) continue;
            !0 === t[0] && (t[0] = void 0);
            let r = e.call(this, ...t);
            "function" == typeof r && this.transformers.use(r);
          }
          return (
            (this.frozen = !0),
            (this.freezeIndex = Number.POSITIVE_INFINITY),
            this
          );
        }
        parse(e) {
          this.freeze();
          let t = tX(e),
            r = this.parser || this.Parser;
          return tz("parse", r), r(String(t), t);
        }
        process(e, t) {
          let r = this;
          return (
            this.freeze(),
            tz("process", this.parser || this.Parser),
            tj("process", this.compiler || this.Compiler),
            t ? n(void 0, t) : new Promise(n)
          );
          function n(n, i) {
            let o = tX(e),
              s = r.parse(o);
            function l(e, r) {
              e || !r
                ? i(e)
                : n
                ? n(r)
                : ((0, a.ok)(t, "`done` is defined if `resolve` is not"),
                  t(void 0, r));
            }
            r.run(s, o, function (e, t, n) {
              if (e || !t || !n) return l(e);
              let a = r.stringify(t, n);
              "string" == typeof a ||
              (a &&
                "object" == typeof a &&
                "byteLength" in a &&
                "byteOffset" in a)
                ? (n.value = a)
                : (n.result = a),
                l(e, n);
            });
          }
        }
        processSync(e) {
          let t,
            r = !1;
          return (
            this.freeze(),
            tz("processSync", this.parser || this.Parser),
            tj("processSync", this.compiler || this.Compiler),
            this.process(e, function (e, n) {
              (r = !0), tv(e), (t = n);
            }),
            tK("processSync", "process", r),
            (0, a.ok)(t, "we either bailed on an error or have a tree"),
            t
          );
        }
        run(e, t, r) {
          tQ(e), this.freeze();
          let n = this.transformers;
          return (
            r || "function" != typeof t || ((r = t), (t = void 0)),
            r ? i(void 0, r) : new Promise(i)
          );
          function i(i, o) {
            (0, a.ok)(
              "function" != typeof t,
              "`file` can’t be a `done` anymore, we checked"
            );
            let s = tX(t);
            n.run(e, s, function (t, n, s) {
              let l = n || e;
              t
                ? o(t)
                : i
                ? i(l)
                : ((0, a.ok)(r, "`done` is defined if `resolve` is not"),
                  r(void 0, l, s));
            });
          }
        }
        runSync(e, t) {
          let r,
            n = !1;
          return (
            this.run(e, t, function (e, t) {
              tv(e), (r = t), (n = !0);
            }),
            tK("runSync", "run", n),
            (0, a.ok)(r, "we either bailed on an error or have a tree"),
            r
          );
        }
        stringify(e, t) {
          this.freeze();
          let r = tX(t),
            n = this.compiler || this.Compiler;
          return tj("stringify", n), tQ(e), n(e, r);
        }
        use(e, ...t) {
          let r = this.attachers,
            n = this.namespace;
          if ((tW("use", this.frozen), null == e));
          else if ("function" == typeof e) o(e, t);
          else if ("object" == typeof e) Array.isArray(e) ? i(e) : a(e);
          else throw TypeError("Expected usable value, not `" + e + "`");
          return this;
          function a(e) {
            if (!("plugins" in e) && !("settings" in e))
              throw Error(
                "Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither"
              );
            i(e.plugins),
              e.settings && (n.settings = tO(!0, n.settings, e.settings));
          }
          function i(e) {
            let t = -1;
            if (null == e);
            else if (Array.isArray(e))
              for (; ++t < e.length; )
                !(function (e) {
                  if ("function" == typeof e) o(e, []);
                  else if ("object" == typeof e) {
                    if (Array.isArray(e)) {
                      let [t, ...r] = e;
                      o(t, r);
                    } else a(e);
                  } else
                    throw TypeError("Expected usable value, not `" + e + "`");
                })(e[t]);
            else throw TypeError("Expected a list of plugins, not `" + e + "`");
          }
          function o(e, t) {
            let n = -1,
              a = -1;
            for (; ++n < r.length; )
              if (r[n][0] === e) {
                a = n;
                break;
              }
            if (-1 === a) r.push([e, ...t]);
            else if (t.length > 0) {
              let [n, ...i] = t,
                o = r[a][1];
              tR(o) && tR(n) && (n = tO(!0, o, n)), (r[a] = [e, n, ...i]);
            }
          }
        }
      }
      let tV = new tY().freeze();
      function tz(e, t) {
        if ("function" != typeof t)
          throw TypeError("Cannot `" + e + "` without `parser`");
      }
      function tj(e, t) {
        if ("function" != typeof t)
          throw TypeError("Cannot `" + e + "` without `compiler`");
      }
      function tW(e, t) {
        if (t)
          throw Error(
            "Cannot call `" +
              e +
              "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`."
          );
      }
      function tQ(e) {
        if (!tR(e) || "string" != typeof e.type)
          throw TypeError("Expected node, got `" + e + "`");
      }
      function tK(e, t, r) {
        if (!r)
          throw Error("`" + e + "` finished async. Use `" + t + "` instead");
      }
      function tX(e) {
        return e && "object" == typeof e && "message" in e && "messages" in e
          ? e
          : new tB(e);
      }
      let t$ = [],
        tZ = { allowDangerousHtml: !0 },
        tJ = /^(https?|ircs?|mailto|xmpp)$/i,
        t0 = [
          { from: "astPlugins", id: "remove-buggy-html-in-markdown-parser" },
          {
            from: "allowDangerousHtml",
            id: "remove-buggy-html-in-markdown-parser",
          },
          {
            from: "allowNode",
            id: "replace-allownode-allowedtypes-and-disallowedtypes",
            to: "allowElement",
          },
          {
            from: "allowedTypes",
            id: "replace-allownode-allowedtypes-and-disallowedtypes",
            to: "allowedElements",
          },
          {
            from: "disallowedTypes",
            id: "replace-allownode-allowedtypes-and-disallowedtypes",
            to: "disallowedElements",
          },
          { from: "escapeHtml", id: "remove-buggy-html-in-markdown-parser" },
          { from: "includeElementIndex", id: "#remove-includeelementindex" },
          {
            from: "includeNodeIndex",
            id: "change-includenodeindex-to-includeelementindex",
          },
          { from: "linkTarget", id: "remove-linktarget" },
          {
            from: "plugins",
            id: "change-plugins-to-remarkplugins",
            to: "remarkPlugins",
          },
          { from: "rawSourcePos", id: "#remove-rawsourcepos" },
          {
            from: "renderers",
            id: "change-renderers-to-components",
            to: "components",
          },
          { from: "source", id: "change-source-to-children", to: "children" },
          { from: "sourcePos", id: "#remove-sourcepos" },
          {
            from: "transformImageUri",
            id: "#add-urltransform",
            to: "urlTransform",
          },
          {
            from: "transformLinkUri",
            id: "#add-urltransform",
            to: "urlTransform",
          },
        ];
      function t1(e) {
        let t = e.allowedElements,
          r = e.allowElement,
          n = e.children || "",
          i = e.className,
          o = e.components,
          s = e.disallowedElements,
          l = e.rehypePlugins || t$,
          c = e.remarkPlugins || t$,
          u = e.remarkRehypeOptions ? { ...e.remarkRehypeOptions, ...tZ } : tZ,
          p = e.skipHtml,
          h = e.unwrapDisallowed,
          f = e.urlTransform || t2,
          m = tV().use(tu).use(c).use(tI, u).use(l),
          g = new tB();
        for (let r of ("string" == typeof n
          ? (g.value = n)
          : (0, a.t1)(
              "Unexpected value `" +
                n +
                "` for `children` prop, expected `string`"
            ),
        t &&
          s &&
          (0, a.t1)(
            "Unexpected combined `allowedElements` and `disallowedElements`, expected one or the other"
          ),
        t0))
          Object.hasOwn(e, r.from) &&
            (0, a.t1)(
              "Unexpected `" +
                r.from +
                "` prop, " +
                (r.to ? "use `" + r.to + "` instead" : "remove it") +
                " (see <https://github.com/remarkjs/react-markdown/blob/main/changelog.md#" +
                r.id +
                "> for more info)"
            );
        let E = m.parse(g),
          A = m.runSync(E, g);
        return (
          i &&
            (A = {
              type: "element",
              tagName: "div",
              properties: { className: i },
              children: "root" === A.type ? A.children : [A],
            }),
          (0, tm.Vn)(A, function (e, n, a) {
            if ("raw" === e.type && a && "number" == typeof n)
              return (
                p
                  ? a.children.splice(n, 1)
                  : (a.children[n] = { type: "text", value: e.value }),
                n
              );
            if ("element" === e.type) {
              let t;
              for (t in U)
                if (Object.hasOwn(U, t) && Object.hasOwn(e.properties, t)) {
                  let r = e.properties[t],
                    n = U[t];
                  (null === n || n.includes(e.tagName)) &&
                    (e.properties[t] = f(String(r || ""), t, e));
                }
            }
            if ("element" === e.type) {
              let i = t ? !t.includes(e.tagName) : !!s && s.includes(e.tagName);
              if (
                (!i && r && "number" == typeof n && (i = !r(e, n, a)),
                i && a && "number" == typeof n)
              )
                return (
                  h && e.children
                    ? a.children.splice(n, 1, ...e.children)
                    : a.children.splice(n, 1),
                  n
                );
            }
          }),
          (function (e, t) {
            var r, n, a;
            let i;
            if (!t || void 0 === t.Fragment)
              throw TypeError("Expected `Fragment` in options");
            let o = t.filePath || void 0;
            if (t.development) {
              if ("function" != typeof t.jsxDEV)
                throw TypeError(
                  "Expected `jsxDEV` in options when `development: true`"
                );
              (r = t.jsxDEV),
                (i = function (e, t, n, a) {
                  let i = Array.isArray(n.children),
                    s = (0, T.Pk)(e);
                  return r(
                    t,
                    n,
                    a,
                    i,
                    {
                      columnNumber: s ? s.column - 1 : void 0,
                      fileName: o,
                      lineNumber: s ? s.line : void 0,
                    },
                    void 0
                  );
                });
            } else {
              if ("function" != typeof t.jsx)
                throw TypeError("Expected `jsx` in production options");
              if ("function" != typeof t.jsxs)
                throw TypeError("Expected `jsxs` in production options");
              (n = t.jsx),
                (a = t.jsxs),
                (i = function (e, t, r, i) {
                  let o = Array.isArray(r.children) ? a : n;
                  return i ? o(t, r, i) : o(t, r);
                });
            }
            let s = {
                Fragment: t.Fragment,
                ancestors: [],
                components: t.components || {},
                create: i,
                elementAttributeNameCase: t.elementAttributeNameCase || "react",
                evaluater: t.createEvaluater ? t.createEvaluater() : void 0,
                filePath: o,
                ignoreInvalidStyle: t.ignoreInvalidStyle || !1,
                passKeys: !1 !== t.passKeys,
                passNode: t.passNode || !1,
                schema: "svg" === t.space ? d.YP : d.dy,
                stylePropertyNameCase: t.stylePropertyNameCase || "dom",
                tableCellAlignToStyle: !1 !== t.tableCellAlignToStyle,
              },
              l = R(s, e, void 0);
            return l && "string" != typeof l
              ? l
              : s.create(e, s.Fragment, { children: l || void 0 }, void 0);
          })(A, {
            Fragment: H.Fragment,
            components: o,
            ignoreInvalidStyle: !0,
            jsx: H.jsx,
            jsxs: H.jsxs,
            passKeys: !0,
            passNode: !0,
          })
        );
      }
      function t2(e) {
        let t = e.indexOf(":"),
          r = e.indexOf("?"),
          n = e.indexOf("#"),
          a = e.indexOf("/");
        return -1 === t ||
          (-1 !== a && t > a) ||
          (-1 !== r && t > r) ||
          (-1 !== n && t > n) ||
          tJ.test(e.slice(0, t))
          ? e
          : "";
      }
    },
    2549: function (e, t, r) {
      "use strict";
      r.d(t, {
        Z: function () {
          return rn;
        },
      });
      var n,
        a,
        i,
        o,
        s,
        l,
        c,
        u,
        p,
        d,
        h,
        f,
        m,
        g,
        E,
        T,
        A,
        b,
        D,
        y,
        _,
        S,
        C,
        k,
        N,
        I,
        v,
        O,
        R,
        L,
        x,
        w = r(2835),
        P = r(4345),
        M = r(1634),
        B = r(5668);
      let F = /[#.]/g;
      var U = r(6103),
        H = r(3859),
        q = r(342);
      let G = {}.hasOwnProperty;
      function Y(e, t, r) {
        let n =
          r &&
          (function (e) {
            let t = {},
              r = -1;
            for (; ++r < e.length; ) t[e[r].toLowerCase()] = e[r];
            return t;
          })(r);
        return function (r, a, ...i) {
          let o,
            s = -1;
          if (null == r) (o = { type: "root", children: [] }), i.unshift(a);
          else if (
            (((o = (function (e, t) {
              let r, n;
              let a = e || "",
                i = {},
                o = 0;
              for (; o < a.length; ) {
                F.lastIndex = o;
                let e = F.exec(a),
                  t = a.slice(o, e ? e.index : a.length);
                t &&
                  (r
                    ? "#" === r
                      ? (i.id = t)
                      : Array.isArray(i.className)
                      ? i.className.push(t)
                      : (i.className = [t])
                    : (n = t),
                  (o += t.length)),
                  e && ((r = e[0]), o++);
              }
              return {
                type: "element",
                tagName: n || t || "div",
                properties: i,
                children: [],
              };
            })(r, t)).tagName = o.tagName.toLowerCase()),
            n && G.call(n, o.tagName) && (o.tagName = n[o.tagName]),
            (function (e) {
              if (null === e || "object" != typeof e || Array.isArray(e))
                return !0;
              if ("string" != typeof e.type) return !1;
              for (let t of Object.keys(e)) {
                let r = e[t];
                if (r && "object" == typeof r) {
                  if (!Array.isArray(r)) return !0;
                  for (let e of r)
                    if ("number" != typeof e && "string" != typeof e) return !0;
                }
              }
              return !!("children" in e && Array.isArray(e.children));
            })(a))
          )
            i.unshift(a);
          else {
            let t;
            for (t in a)
              G.call(a, t) &&
                (function (e, t, r, n) {
                  let a;
                  let i = (0, U.s)(e, r),
                    o = -1;
                  if (null != n) {
                    if ("number" == typeof n) {
                      if (Number.isNaN(n)) return;
                      a = n;
                    } else
                      a =
                        "boolean" == typeof n
                          ? n
                          : "string" == typeof n
                          ? i.spaceSeparated
                            ? (0, q.Q)(n)
                            : i.commaSeparated
                            ? (0, B.Q)(n)
                            : i.commaOrSpaceSeparated
                            ? (0, q.Q)((0, B.Q)(n).join(" "))
                            : V(i, i.property, n)
                          : Array.isArray(n)
                          ? n.concat()
                          : "style" === i.property
                          ? (function (e) {
                              let t;
                              let r = [];
                              for (t in e)
                                G.call(e, t) && r.push([t, e[t]].join(": "));
                              return r.join("; ");
                            })(n)
                          : String(n);
                    if (Array.isArray(a)) {
                      let e = [];
                      for (; ++o < a.length; ) {
                        let t = V(i, i.property, a[o]);
                        e[o] = t;
                      }
                      a = e;
                    }
                    if (
                      "className" === i.property &&
                      Array.isArray(t.className)
                    ) {
                      let e = a;
                      a = t.className.concat(e);
                    }
                    t[i.property] = a;
                  }
                })(e, o.properties, t, a[t]);
          }
          for (; ++s < i.length; )
            !(function e(t, r) {
              let n = -1;
              if (null == r);
              else if ("string" == typeof r || "number" == typeof r)
                t.push({ type: "text", value: String(r) });
              else if (Array.isArray(r)) for (; ++n < r.length; ) e(t, r[n]);
              else if ("object" == typeof r && "type" in r)
                "root" === r.type ? e(t, r.children) : t.push(r);
              else
                throw Error("Expected node, nodes, or string, got `" + r + "`");
            })(o.children, i[s]);
          return (
            "element" === o.type &&
              "template" === o.tagName &&
              ((o.content = { type: "root", children: o.children }),
              (o.children = [])),
            o
          );
        };
      }
      function V(e, t, r) {
        if ("string" == typeof r) {
          if (e.number && r && !Number.isNaN(Number(r))) return Number(r);
          if (
            (e.boolean || e.overloadedBoolean) &&
            ("" === r || (0, H.F)(r) === (0, H.F)(t))
          )
            return !0;
        }
        return r;
      }
      let z = Y(M.dy, "div"),
        j = Y(M.YP, "g", [
          "altGlyph",
          "altGlyphDef",
          "altGlyphItem",
          "animateColor",
          "animateMotion",
          "animateTransform",
          "clipPath",
          "feBlend",
          "feColorMatrix",
          "feComponentTransfer",
          "feComposite",
          "feConvolveMatrix",
          "feDiffuseLighting",
          "feDisplacementMap",
          "feDistantLight",
          "feDropShadow",
          "feFlood",
          "feFuncA",
          "feFuncB",
          "feFuncG",
          "feFuncR",
          "feGaussianBlur",
          "feImage",
          "feMerge",
          "feMergeNode",
          "feMorphology",
          "feOffset",
          "fePointLight",
          "feSpecularLighting",
          "feSpotLight",
          "feTile",
          "feTurbulence",
          "foreignObject",
          "glyphRef",
          "linearGradient",
          "radialGradient",
          "solidColor",
          "textArea",
          "textPath",
        ]);
      function W(e, t) {
        let r = e.indexOf("\r", t),
          n = e.indexOf("\n", t);
        return -1 === n ? r : -1 === r || r + 1 === n ? n : r < n ? r : n;
      }
      let Q = {
          html: "http://www.w3.org/1999/xhtml",
          mathml: "http://www.w3.org/1998/Math/MathML",
          svg: "http://www.w3.org/2000/svg",
          xlink: "http://www.w3.org/1999/xlink",
          xml: "http://www.w3.org/XML/1998/namespace",
          xmlns: "http://www.w3.org/2000/xmlns/",
        },
        K = {}.hasOwnProperty,
        X = Object.prototype;
      function $(e, t) {
        let r;
        switch (t.nodeName) {
          case "#comment":
            return (r = { type: "comment", value: t.data }), J(e, t, r), r;
          case "#document":
          case "#document-fragment": {
            let n =
              "mode" in t &&
              ("quirks" === t.mode || "limited-quirks" === t.mode);
            if (
              ((r = {
                type: "root",
                children: Z(e, t.childNodes),
                data: { quirksMode: n },
              }),
              e.file && e.location)
            ) {
              let t = String(e.file),
                n = (function (e) {
                  let t = String(e),
                    r = [];
                  return {
                    toOffset: function (e) {
                      if (
                        e &&
                        "number" == typeof e.line &&
                        "number" == typeof e.column &&
                        !Number.isNaN(e.line) &&
                        !Number.isNaN(e.column)
                      ) {
                        for (; r.length < e.line; ) {
                          let e = r[r.length - 1],
                            n = W(t, e),
                            a = -1 === n ? t.length + 1 : n + 1;
                          if (e === a) break;
                          r.push(a);
                        }
                        let n = (e.line > 1 ? r[e.line - 2] : 0) + e.column - 1;
                        if (n < r[e.line - 1]) return n;
                      }
                    },
                    toPoint: function (e) {
                      if ("number" == typeof e && e > -1 && e <= t.length) {
                        let n = 0;
                        for (;;) {
                          let a = r[n];
                          if (void 0 === a) {
                            let e = W(t, r[n - 1]);
                            (a = -1 === e ? t.length + 1 : e + 1), (r[n] = a);
                          }
                          if (a > e)
                            return {
                              line: n + 1,
                              column: e - (n > 0 ? r[n - 1] : 0) + 1,
                              offset: e,
                            };
                          n++;
                        }
                      }
                    },
                  };
                })(t),
                a = n.toPoint(0),
                i = n.toPoint(t.length);
              (0, P.ok)(a, "expected `start`"),
                (0, P.ok)(i, "expected `end`"),
                (r.position = { start: a, end: i });
            }
            return r;
          }
          case "#documentType":
            return J(e, t, (r = { type: "doctype" })), r;
          case "#text":
            return (r = { type: "text", value: t.value }), J(e, t, r), r;
          default:
            return (function (e, t) {
              let r = e.schema;
              e.schema = t.namespaceURI === Q.svg ? M.YP : M.dy;
              let n = -1,
                a = {};
              for (; ++n < t.attrs.length; ) {
                let e = t.attrs[n],
                  r = (e.prefix ? e.prefix + ":" : "") + e.name;
                K.call(X, r) || (a[r] = e.value);
              }
              let i = ("svg" === e.schema.space ? j : z)(
                t.tagName,
                a,
                Z(e, t.childNodes)
              );
              if ((J(e, t, i), "template" === i.tagName)) {
                let r = t.sourceCodeLocation,
                  n = r && r.startTag && ee(r.startTag),
                  a = r && r.endTag && ee(r.endTag),
                  o = $(e, t.content);
                n &&
                  a &&
                  e.file &&
                  (o.position = { start: n.end, end: a.start }),
                  (i.content = o);
              }
              return (e.schema = r), i;
            })(e, t);
        }
      }
      function Z(e, t) {
        let r = -1,
          n = [];
        for (; ++r < t.length; ) {
          let a = $(e, t[r]);
          n.push(a);
        }
        return n;
      }
      function J(e, t, r) {
        if ("sourceCodeLocation" in t && t.sourceCodeLocation && e.file) {
          let n = (function (e, t, r) {
            let n = ee(r);
            if ("element" === t.type) {
              let a = t.children[t.children.length - 1];
              if (
                (n &&
                  !r.endTag &&
                  a &&
                  a.position &&
                  a.position.end &&
                  (n.end = Object.assign({}, a.position.end)),
                e.verbose)
              ) {
                let n;
                let a = {};
                if (r.attrs)
                  for (n in r.attrs)
                    K.call(r.attrs, n) &&
                      (a[(0, U.s)(e.schema, n).property] = ee(r.attrs[n]));
                (0, P.ok)(r.startTag, "a start tag should exist");
                let i = ee(r.startTag),
                  o = r.endTag ? ee(r.endTag) : void 0,
                  s = { opening: i };
                o && (s.closing = o),
                  (s.properties = a),
                  (t.data = { position: s });
              }
            }
            return n;
          })(e, r, t.sourceCodeLocation);
          n && ((e.location = !0), (r.position = n));
        }
      }
      function ee(e) {
        let t = et({
            line: e.startLine,
            column: e.startCol,
            offset: e.startOffset,
          }),
          r = et({ line: e.endLine, column: e.endCol, offset: e.endOffset });
        return t || r ? { start: t, end: r } : void 0;
      }
      function et(e) {
        return e.line && e.column ? e : void 0;
      }
      let er = {}.hasOwnProperty;
      function en(e, t) {
        let r = t || {};
        function n(t, ...r) {
          let a = n.invalid,
            i = n.handlers;
          if (t && er.call(t, e)) {
            let r = String(t[e]);
            a = er.call(i, r) ? i[r] : n.unknown;
          }
          if (a) return a.call(this, t, ...r);
        }
        return (
          (n.handlers = r.handlers || {}),
          (n.invalid = r.invalid),
          (n.unknown = r.unknown),
          n
        );
      }
      let ea = {}.hasOwnProperty,
        ei = en("type", {
          handlers: {
            root: function (e, t) {
              let r = {
                nodeName: "#document",
                mode: (e.data || {}).quirksMode ? "quirks" : "no-quirks",
                childNodes: [],
              };
              return (r.childNodes = eo(e.children, r, t)), es(e, r), r;
            },
            element: function (e, t) {
              let r;
              let n = t;
              "element" === e.type &&
                "svg" === e.tagName.toLowerCase() &&
                "html" === t.space &&
                (n = M.YP);
              let a = [];
              if (e.properties) {
                for (r in e.properties)
                  if ("children" !== r && ea.call(e.properties, r)) {
                    let t = (function (e, t, r) {
                      let n = (0, U.s)(e, t);
                      if (
                        !1 === r ||
                        null == r ||
                        ("number" == typeof r && Number.isNaN(r)) ||
                        (!r && n.boolean)
                      )
                        return;
                      Array.isArray(r) &&
                        (r = n.commaSeparated ? (0, B.P)(r) : (0, q.P)(r));
                      let a = {
                        name: n.attribute,
                        value: !0 === r ? "" : String(r),
                      };
                      if (n.space && "html" !== n.space && "svg" !== n.space) {
                        let e = a.name.indexOf(":");
                        e < 0
                          ? (a.prefix = "")
                          : ((a.name = a.name.slice(e + 1)),
                            (a.prefix = n.attribute.slice(0, e))),
                          (a.namespace = Q[n.space]);
                      }
                      return a;
                    })(n, r, e.properties[r]);
                    t && a.push(t);
                  }
              }
              let i = n.space;
              (0, P.ok)(i);
              let o = {
                nodeName: e.tagName,
                tagName: e.tagName,
                attrs: a,
                namespaceURI: Q[i],
                childNodes: [],
                parentNode: null,
              };
              return (
                (o.childNodes = eo(e.children, o, n)),
                es(e, o),
                "template" === e.tagName &&
                  e.content &&
                  (o.content = (function (e, t) {
                    let r = { nodeName: "#document-fragment", childNodes: [] };
                    return (r.childNodes = eo(e.children, r, t)), es(e, r), r;
                  })(e.content, n)),
                o
              );
            },
            text: function (e) {
              let t = { nodeName: "#text", value: e.value, parentNode: null };
              return es(e, t), t;
            },
            comment: function (e) {
              let t = { nodeName: "#comment", data: e.value, parentNode: null };
              return es(e, t), t;
            },
            doctype: function (e) {
              let t = {
                nodeName: "#documentType",
                name: "html",
                publicId: "",
                systemId: "",
                parentNode: null,
              };
              return es(e, t), t;
            },
          },
        });
      function eo(e, t, r) {
        let n = -1,
          a = [];
        if (e)
          for (; ++n < e.length; ) {
            let i = ei(e[n], r);
            (i.parentNode = t), a.push(i);
          }
        return a;
      }
      function es(e, t) {
        let r = e.position;
        r &&
          r.start &&
          r.end &&
          ((0, P.ok)("number" == typeof r.start.offset),
          (0, P.ok)("number" == typeof r.end.offset),
          (t.sourceCodeLocation = {
            startLine: r.start.line,
            startCol: r.start.column,
            startOffset: r.start.offset,
            endLine: r.end.line,
            endCol: r.end.column,
            endOffset: r.end.offset,
          }));
      }
      let el = [
          "area",
          "base",
          "basefont",
          "bgsound",
          "br",
          "col",
          "command",
          "embed",
          "frame",
          "hr",
          "image",
          "img",
          "input",
          "keygen",
          "link",
          "meta",
          "param",
          "source",
          "track",
          "wbr",
        ],
        ec = new Set([
          65534, 65535, 131070, 131071, 196606, 196607, 262142, 262143, 327678,
          327679, 393214, 393215, 458750, 458751, 524286, 524287, 589822,
          589823, 655358, 655359, 720894, 720895, 786430, 786431, 851966,
          851967, 917502, 917503, 983038, 983039, 1048574, 1048575, 1114110,
          1114111,
        ]);
      ((n = T || (T = {}))[(n.EOF = -1)] = "EOF"),
        (n[(n.NULL = 0)] = "NULL"),
        (n[(n.TABULATION = 9)] = "TABULATION"),
        (n[(n.CARRIAGE_RETURN = 13)] = "CARRIAGE_RETURN"),
        (n[(n.LINE_FEED = 10)] = "LINE_FEED"),
        (n[(n.FORM_FEED = 12)] = "FORM_FEED"),
        (n[(n.SPACE = 32)] = "SPACE"),
        (n[(n.EXCLAMATION_MARK = 33)] = "EXCLAMATION_MARK"),
        (n[(n.QUOTATION_MARK = 34)] = "QUOTATION_MARK"),
        (n[(n.AMPERSAND = 38)] = "AMPERSAND"),
        (n[(n.APOSTROPHE = 39)] = "APOSTROPHE"),
        (n[(n.HYPHEN_MINUS = 45)] = "HYPHEN_MINUS"),
        (n[(n.SOLIDUS = 47)] = "SOLIDUS"),
        (n[(n.DIGIT_0 = 48)] = "DIGIT_0"),
        (n[(n.DIGIT_9 = 57)] = "DIGIT_9"),
        (n[(n.SEMICOLON = 59)] = "SEMICOLON"),
        (n[(n.LESS_THAN_SIGN = 60)] = "LESS_THAN_SIGN"),
        (n[(n.EQUALS_SIGN = 61)] = "EQUALS_SIGN"),
        (n[(n.GREATER_THAN_SIGN = 62)] = "GREATER_THAN_SIGN"),
        (n[(n.QUESTION_MARK = 63)] = "QUESTION_MARK"),
        (n[(n.LATIN_CAPITAL_A = 65)] = "LATIN_CAPITAL_A"),
        (n[(n.LATIN_CAPITAL_Z = 90)] = "LATIN_CAPITAL_Z"),
        (n[(n.RIGHT_SQUARE_BRACKET = 93)] = "RIGHT_SQUARE_BRACKET"),
        (n[(n.GRAVE_ACCENT = 96)] = "GRAVE_ACCENT"),
        (n[(n.LATIN_SMALL_A = 97)] = "LATIN_SMALL_A"),
        (n[(n.LATIN_SMALL_Z = 122)] = "LATIN_SMALL_Z");
      let eu = {
        DASH_DASH: "--",
        CDATA_START: "[CDATA[",
        DOCTYPE: "doctype",
        SCRIPT: "script",
        PUBLIC: "public",
        SYSTEM: "system",
      };
      function ep(e) {
        return e >= 55296 && e <= 57343;
      }
      function ed(e) {
        return (
          (32 !== e &&
            10 !== e &&
            13 !== e &&
            9 !== e &&
            12 !== e &&
            e >= 1 &&
            e <= 31) ||
          (e >= 127 && e <= 159)
        );
      }
      function eh(e) {
        return (e >= 64976 && e <= 65007) || ec.has(e);
      }
      ((a = A || (A = {})).controlCharacterInInputStream =
        "control-character-in-input-stream"),
        (a.noncharacterInInputStream = "noncharacter-in-input-stream"),
        (a.surrogateInInputStream = "surrogate-in-input-stream"),
        (a.nonVoidHtmlElementStartTagWithTrailingSolidus =
          "non-void-html-element-start-tag-with-trailing-solidus"),
        (a.endTagWithAttributes = "end-tag-with-attributes"),
        (a.endTagWithTrailingSolidus = "end-tag-with-trailing-solidus"),
        (a.unexpectedSolidusInTag = "unexpected-solidus-in-tag"),
        (a.unexpectedNullCharacter = "unexpected-null-character"),
        (a.unexpectedQuestionMarkInsteadOfTagName =
          "unexpected-question-mark-instead-of-tag-name"),
        (a.invalidFirstCharacterOfTagName =
          "invalid-first-character-of-tag-name"),
        (a.unexpectedEqualsSignBeforeAttributeName =
          "unexpected-equals-sign-before-attribute-name"),
        (a.missingEndTagName = "missing-end-tag-name"),
        (a.unexpectedCharacterInAttributeName =
          "unexpected-character-in-attribute-name"),
        (a.unknownNamedCharacterReference =
          "unknown-named-character-reference"),
        (a.missingSemicolonAfterCharacterReference =
          "missing-semicolon-after-character-reference"),
        (a.unexpectedCharacterAfterDoctypeSystemIdentifier =
          "unexpected-character-after-doctype-system-identifier"),
        (a.unexpectedCharacterInUnquotedAttributeValue =
          "unexpected-character-in-unquoted-attribute-value"),
        (a.eofBeforeTagName = "eof-before-tag-name"),
        (a.eofInTag = "eof-in-tag"),
        (a.missingAttributeValue = "missing-attribute-value"),
        (a.missingWhitespaceBetweenAttributes =
          "missing-whitespace-between-attributes"),
        (a.missingWhitespaceAfterDoctypePublicKeyword =
          "missing-whitespace-after-doctype-public-keyword"),
        (a.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers =
          "missing-whitespace-between-doctype-public-and-system-identifiers"),
        (a.missingWhitespaceAfterDoctypeSystemKeyword =
          "missing-whitespace-after-doctype-system-keyword"),
        (a.missingQuoteBeforeDoctypePublicIdentifier =
          "missing-quote-before-doctype-public-identifier"),
        (a.missingQuoteBeforeDoctypeSystemIdentifier =
          "missing-quote-before-doctype-system-identifier"),
        (a.missingDoctypePublicIdentifier =
          "missing-doctype-public-identifier"),
        (a.missingDoctypeSystemIdentifier =
          "missing-doctype-system-identifier"),
        (a.abruptDoctypePublicIdentifier = "abrupt-doctype-public-identifier"),
        (a.abruptDoctypeSystemIdentifier = "abrupt-doctype-system-identifier"),
        (a.cdataInHtmlContent = "cdata-in-html-content"),
        (a.incorrectlyOpenedComment = "incorrectly-opened-comment"),
        (a.eofInScriptHtmlCommentLikeText =
          "eof-in-script-html-comment-like-text"),
        (a.eofInDoctype = "eof-in-doctype"),
        (a.nestedComment = "nested-comment"),
        (a.abruptClosingOfEmptyComment = "abrupt-closing-of-empty-comment"),
        (a.eofInComment = "eof-in-comment"),
        (a.incorrectlyClosedComment = "incorrectly-closed-comment"),
        (a.eofInCdata = "eof-in-cdata"),
        (a.absenceOfDigitsInNumericCharacterReference =
          "absence-of-digits-in-numeric-character-reference"),
        (a.nullCharacterReference = "null-character-reference"),
        (a.surrogateCharacterReference = "surrogate-character-reference"),
        (a.characterReferenceOutsideUnicodeRange =
          "character-reference-outside-unicode-range"),
        (a.controlCharacterReference = "control-character-reference"),
        (a.noncharacterCharacterReference = "noncharacter-character-reference"),
        (a.missingWhitespaceBeforeDoctypeName =
          "missing-whitespace-before-doctype-name"),
        (a.missingDoctypeName = "missing-doctype-name"),
        (a.invalidCharacterSequenceAfterDoctypeName =
          "invalid-character-sequence-after-doctype-name"),
        (a.duplicateAttribute = "duplicate-attribute"),
        (a.nonConformingDoctype = "non-conforming-doctype"),
        (a.missingDoctype = "missing-doctype"),
        (a.misplacedDoctype = "misplaced-doctype"),
        (a.endTagWithoutMatchingOpenElement =
          "end-tag-without-matching-open-element"),
        (a.closingOfElementWithOpenChildElements =
          "closing-of-element-with-open-child-elements"),
        (a.disallowedContentInNoscriptInHead =
          "disallowed-content-in-noscript-in-head"),
        (a.openElementsLeftAfterEof = "open-elements-left-after-eof"),
        (a.abandonedHeadElementChild = "abandoned-head-element-child"),
        (a.misplacedStartTagForHeadElement =
          "misplaced-start-tag-for-head-element"),
        (a.nestedNoscriptInHead = "nested-noscript-in-head"),
        (a.eofInElementThatCanContainOnlyText =
          "eof-in-element-that-can-contain-only-text");
      class ef {
        constructor(e) {
          (this.handler = e),
            (this.html = ""),
            (this.pos = -1),
            (this.lastGapPos = -2),
            (this.gapStack = []),
            (this.skipNextNewLine = !1),
            (this.lastChunkWritten = !1),
            (this.endOfChunkHit = !1),
            (this.bufferWaterline = 65536),
            (this.isEol = !1),
            (this.lineStartPos = 0),
            (this.droppedBufferSize = 0),
            (this.line = 1),
            (this.lastErrOffset = -1);
        }
        get col() {
          return (
            this.pos - this.lineStartPos + Number(this.lastGapPos !== this.pos)
          );
        }
        get offset() {
          return this.droppedBufferSize + this.pos;
        }
        getError(e, t) {
          let { line: r, col: n, offset: a } = this,
            i = n + t,
            o = a + t;
          return {
            code: e,
            startLine: r,
            endLine: r,
            startCol: i,
            endCol: i,
            startOffset: o,
            endOffset: o,
          };
        }
        _err(e) {
          this.handler.onParseError &&
            this.lastErrOffset !== this.offset &&
            ((this.lastErrOffset = this.offset),
            this.handler.onParseError(this.getError(e, 0)));
        }
        _addGap() {
          this.gapStack.push(this.lastGapPos), (this.lastGapPos = this.pos);
        }
        _processSurrogate(e) {
          if (this.pos !== this.html.length - 1) {
            let t = this.html.charCodeAt(this.pos + 1);
            if (t >= 56320 && t <= 57343)
              return this.pos++, this._addGap(), (e - 55296) * 1024 + 9216 + t;
          } else if (!this.lastChunkWritten)
            return (this.endOfChunkHit = !0), T.EOF;
          return this._err(A.surrogateInInputStream), e;
        }
        willDropParsedChunk() {
          return this.pos > this.bufferWaterline;
        }
        dropParsedChunk() {
          this.willDropParsedChunk() &&
            ((this.html = this.html.substring(this.pos)),
            (this.lineStartPos -= this.pos),
            (this.droppedBufferSize += this.pos),
            (this.pos = 0),
            (this.lastGapPos = -2),
            (this.gapStack.length = 0));
        }
        write(e, t) {
          this.html.length > 0 ? (this.html += e) : (this.html = e),
            (this.endOfChunkHit = !1),
            (this.lastChunkWritten = t);
        }
        insertHtmlAtCurrentPos(e) {
          (this.html =
            this.html.substring(0, this.pos + 1) +
            e +
            this.html.substring(this.pos + 1)),
            (this.endOfChunkHit = !1);
        }
        startsWith(e, t) {
          if (this.pos + e.length > this.html.length)
            return (this.endOfChunkHit = !this.lastChunkWritten), !1;
          if (t) return this.html.startsWith(e, this.pos);
          for (let t = 0; t < e.length; t++)
            if ((32 | this.html.charCodeAt(this.pos + t)) !== e.charCodeAt(t))
              return !1;
          return !0;
        }
        peek(e) {
          let t = this.pos + e;
          if (t >= this.html.length)
            return (this.endOfChunkHit = !this.lastChunkWritten), T.EOF;
          let r = this.html.charCodeAt(t);
          return r === T.CARRIAGE_RETURN ? T.LINE_FEED : r;
        }
        advance() {
          if (
            (this.pos++,
            this.isEol &&
              ((this.isEol = !1), this.line++, (this.lineStartPos = this.pos)),
            this.pos >= this.html.length)
          )
            return (this.endOfChunkHit = !this.lastChunkWritten), T.EOF;
          let e = this.html.charCodeAt(this.pos);
          return e === T.CARRIAGE_RETURN
            ? ((this.isEol = !0), (this.skipNextNewLine = !0), T.LINE_FEED)
            : e === T.LINE_FEED && ((this.isEol = !0), this.skipNextNewLine)
            ? (this.line--,
              (this.skipNextNewLine = !1),
              this._addGap(),
              this.advance())
            : ((this.skipNextNewLine = !1),
              ep(e) && (e = this._processSurrogate(e)),
              null === this.handler.onParseError ||
                (e > 31 && e < 127) ||
                e === T.LINE_FEED ||
                e === T.CARRIAGE_RETURN ||
                (e > 159 && e < 64976) ||
                this._checkForProblematicCharacters(e),
              e);
        }
        _checkForProblematicCharacters(e) {
          ed(e)
            ? this._err(A.controlCharacterInInputStream)
            : eh(e) && this._err(A.noncharacterInInputStream);
        }
        retreat(e) {
          for (this.pos -= e; this.pos < this.lastGapPos; )
            (this.lastGapPos = this.gapStack.pop()), this.pos--;
          this.isEol = !1;
        }
      }
      function em(e, t) {
        for (let r = e.attrs.length - 1; r >= 0; r--)
          if (e.attrs[r].name === t) return e.attrs[r].value;
        return null;
      }
      ((i = b || (b = {}))[(i.CHARACTER = 0)] = "CHARACTER"),
        (i[(i.NULL_CHARACTER = 1)] = "NULL_CHARACTER"),
        (i[(i.WHITESPACE_CHARACTER = 2)] = "WHITESPACE_CHARACTER"),
        (i[(i.START_TAG = 3)] = "START_TAG"),
        (i[(i.END_TAG = 4)] = "END_TAG"),
        (i[(i.COMMENT = 5)] = "COMMENT"),
        (i[(i.DOCTYPE = 6)] = "DOCTYPE"),
        (i[(i.EOF = 7)] = "EOF"),
        (i[(i.HIBERNATION = 8)] = "HIBERNATION");
      var eg = new Uint16Array(
          'ᵁ<\xd5ıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms\x7f\x84\x8b\x90\x95\x98\xa6\xb3\xb9\xc8\xcflig耻\xc6䃆P耻&䀦cute耻\xc1䃁reve;䄂Āiyx}rc耻\xc2䃂;䐐r;쀀\ud835\udd04rave耻\xc0䃀pha;䎑acr;䄀d;橓Āgp\x9d\xa1on;䄄f;쀀\ud835\udd38plyFunction;恡ing耻\xc5䃅Ācs\xbe\xc3r;쀀\ud835\udc9cign;扔ilde耻\xc3䃃ml耻\xc4䃄Ѐaceforsu\xe5\xfb\xfeėĜĢħĪĀcr\xea\xf2kslash;或Ŷ\xf6\xf8;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀\ud835\udd05pf;쀀\ud835\udd39eve;䋘c\xf2ēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻\xa9䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻\xc7䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷\xf2ſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀\ud835\udc9epĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀\ud835\udd07Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀\ud835\udd3bƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegra\xecȹoɴ͹\0\0ͻ\xbb͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔e\xe5ˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀\ud835\udc9frok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻\xd0䃐cute耻\xc9䃉ƀaiyӒӗӜron;䄚rc耻\xca䃊;䐭ot;䄖r;쀀\ud835\udd08rave耻\xc8䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀\ud835\udd3csilon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻\xcb䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀\ud835\udd09lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀\ud835\udd3dAll;戀riertrf;愱c\xf2׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀\ud835\udd0a;拙pf;쀀\ud835\udd3eeater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀\ud835\udca2;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅ\xf2کrok;䄦mpńېۘownHum\xf0įqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻\xcd䃍Āiyܓܘrc耻\xce䃎;䐘ot;䄰r;愑rave耻\xcc䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lie\xf3ϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀\ud835\udd40a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻\xcf䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀\ud835\udd0dpf;쀀\ud835\udd41ǣ߇\0ߌr;쀀\ud835\udca5rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀\ud835\udd0epf;쀀\ud835\udd42cr;쀀\ud835\udca6րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ight\xe1Μs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀\ud835\udd0fĀ;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊight\xe1οight\xe1ϊf;쀀\ud835\udd43erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂ\xf2ࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀\ud835\udd10nusPlus;戓pf;쀀\ud835\udd44c\xf2੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘\xeb૙eryThi\xee૙tedĀGL૸ଆreaterGreate\xf2ٳessLes\xf3ੈLine;䀊r;쀀\ud835\udd11ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀\ud835\udca9ilde耻\xd1䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻\xd3䃓Āiy෎ීrc耻\xd4䃔;䐞blac;䅐r;쀀\ud835\udd12rave耻\xd2䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀\ud835\udd46enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀\ud835\udcaaash耻\xd8䃘iŬื฼de耻\xd5䃕es;樷ml耻\xd6䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀\ud835\udd13i;䎦;䎠usMinus;䂱Āipຢອncareplan\xe5ڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀\ud835\udcab;䎨ȀUfos༑༖༛༟OT耻"䀢r;쀀\ud835\udd14pf;愚cr;쀀\ud835\udcac؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻\xae䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r\xbbཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀\ud835\udd16ortȀDLRUᄪᄴᄾᅉownArrow\xbbОeftArrow\xbb࢚ightArrow\xbb࿝pArrow;憑gma;䎣allCircle;战pf;쀀\ud835\udd4aɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀\ud835\udcaear;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Th\xe1ྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et\xbbሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻\xde䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀\ud835\udd17Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀\ud835\udd4bipleDot;惛Āctዖዛr;쀀\ud835\udcafrok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻\xda䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻\xdb䃛;䐣blac;䅰r;쀀\ud835\udd18rave耻\xd9䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀\ud835\udd4cЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥own\xe1ϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀\ud835\udcb0ilde;䅨ml耻\xdc䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀\ud835\udd19pf;쀀\ud835\udd4dcr;쀀\ud835\udcb1dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀\ud835\udd1apf;쀀\ud835\udd4ecr;쀀\ud835\udcb2Ȁfiosᓋᓐᓒᓘr;쀀\ud835\udd1b;䎞pf;쀀\ud835\udd4fcr;쀀\ud835\udcb3ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻\xdd䃝Āiyᔉᔍrc;䅶;䐫r;쀀\ud835\udd1cpf;쀀\ud835\udd50cr;쀀\ud835\udcb4ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidt\xe8૙a;䎖r;愨pf;愤cr;쀀\ud835\udcb5௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻\xe1䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻\xe2䃢te肻\xb4̆;䐰lig耻\xe6䃦Ā;r\xb2ᖺ;쀀\ud835\udd1erave耻\xe0䃠ĀepᗊᗖĀfpᗏᗔsym;愵\xe8ᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e\xbbᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢\xbb\xb9arr;捼Āgpᙣᙧon;䄅f;쀀\ud835\udd52΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒ\xf1ᚃing耻\xe5䃥ƀctyᚡᚦᚨr;쀀\ud835\udcb6;䀪mpĀ;e዁ᚯ\xf1ʈilde耻\xe3䃣ml耻\xe4䃤Āciᛂᛈonin\xf4ɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e\xbbᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰s\xe9ᜌno\xf5ēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀\ud835\udd1fg΀costuvwឍឝឳេ៕៛៞ƀaiuបពរ\xf0ݠrc;旯p\xbb፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄e\xe5ᑄ\xe5ᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀\ud835\udd53Ā;tᏋᡣom\xbbᏌtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻\xa6䂦Ȁceioᥑᥖᥚᥠr;쀀\ud835\udcb7mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t\xbb᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁\xeeړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻\xe7䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻\xb8ƭptyv;榲t脀\xa2;eᨭᨮ䂢r\xe4Ʋr;쀀\ud835\udd20ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark\xbbᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟\xbbཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it\xbb᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;q\xc7\xc6ɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁\xeeᅠeĀmx᫱᫶ent\xbb᫩e\xf3ɍǧ᫾\0ᬇĀ;dኻᬂot;橭n\xf4Ɇƀfryᬐᬔᬗ;쀀\ud835\udd54o\xe4ɔ脀\xa9;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀\ud835\udcb8Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒre\xe3᭳u\xe3᭵ee;拎edge;拏en耻\xa4䂤earrowĀlrᯮ᯳eft\xbbᮀight\xbbᮽe\xe4ᯝĀciᰁᰇonin\xf4Ƿnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍r\xf2΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸\xf2ᄳhĀ;vᱚᱛ怐\xbbऊūᱡᱧarow;椏a\xe3̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻\xb0䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀\ud835\udd21arĀlrᲳᲵ\xbbࣜ\xbbသʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀\xf7;o᳧ᳰntimes;拇n\xf8᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀\ud835\udd55ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedg\xe5\xfanƀadhᄮᵝᵧownarrow\xf3ᲃarpoonĀlrᵲᵶef\xf4Ჴigh\xf4ᲶŢᵿᶅkaro\xf7གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀\ud835\udcb9;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃r\xf2Щa\xf2ྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴo\xf4ᲉĀcsḎḔute耻\xe9䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻\xea䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀\ud835\udd22ƀ;rsṐṑṗ檚ave耻\xe8䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et\xbbẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀\ud835\udd56ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on\xbbớ;䏵ȀcsuvỪỳἋἣĀioữḱrc\xbbḮɩỹ\0\0ỻ\xedՈantĀglἂἆtr\xbbṝess\xbbṺƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯o\xf4͒ĀahὉὋ;䎷耻\xf0䃰Āmrὓὗl耻\xeb䃫o;悬ƀcipὡὤὧl;䀡s\xf4ծĀeoὬὴctatio\xeeՙnential\xe5չৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotse\xf1Ṅy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀\ud835\udd23lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀\ud835\udd57ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻\xbd䂽;慓耻\xbc䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻\xbe䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀\ud835\udcbbࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lan\xf4٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀\ud835\udd24Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox\xbbℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀\ud835\udd58Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎pro\xf8₞r;楸qĀlqؿ↖les\xf3₈i\xed٫Āen↣↭rtneqq;쀀≩︀\xc5↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽r\xf2ΠȀilmr⇐⇔⇗⇛rs\xf0ᒄf\xbb․il\xf4کĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it\xbb∊lip;怦con;抹r;쀀\ud835\udd25sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀\ud835\udd59bar;怕ƀclt≯≴≸r;쀀\ud835\udcbdas\xe8⇴rok;䄧Ābp⊂⊇ull;恃hen\xbbᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻\xed䃭ƀ;iyݱ⊰⊵rc耻\xee䃮;䐸Ācx⊼⊿y;䐵cl耻\xa1䂡ĀfrΟ⋉;쀀\ud835\udd26rave耻\xec䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓in\xe5ގar\xf4ܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝do\xf4⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙er\xf3ᕣ\xe3⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀\ud835\udd5aa;䎹uest耻\xbf䂿Āci⎊⎏r;쀀\ud835\udcbenʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻\xef䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀\ud835\udd27ath;䈷pf;쀀\ud835\udd5bǣ⏬\0⏱r;쀀\ud835\udcbfrcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀\ud835\udd28reen;䄸cy;䑅cy;䑜pf;쀀\ud835\udd5ccr;쀀\ud835\udcc0஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼r\xf2৆\xf2Εail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴ra\xeeࡌbda;䎻gƀ;dlࢎⓁⓃ;榑\xe5ࢎ;檅uo耻\xab䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝\xeb≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼\xecࢰ\xe2┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□a\xe9⓶arpoonĀdu▯▴own\xbbњp\xbb०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoon\xf3྘quigarro\xf7⇰hreetimes;拋ƀ;qs▋ও◺lan\xf4বʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋ppro\xf8Ⓠot;拖qĀgq♃♅\xf4উgt\xf2⒌\xf4ছi\xedলƀilr♕࣡♚sht;楼;쀀\ud835\udd29Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖r\xf2◁orne\xf2ᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che\xbb⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox\xbb⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽r\xebࣁgƀlmr⛿✍✔eftĀar০✇ight\xe1৲apsto;柼ight\xe1৽parrowĀlr✥✩ef\xf4⓭ight;憬ƀafl✶✹✽r;榅;쀀\ud835\udd5dus;樭imes;樴š❋❏st;戗\xe1ፎƀ;ef❗❘᠀旊nge\xbb❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇r\xf2ࢨorne\xf2ᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀\ud835\udcc1mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹re\xe5◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀\xc5⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻\xaf䂯Āet⡗⡙;時Ā;e⡞⡟朠se\xbb⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻ow\xeeҌef\xf4ए\xf0Ꮡker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle\xbbᘦr;쀀\ud835\udd2ao;愧ƀcdn⢯⢴⣉ro耻\xb5䂵Ȁ;acdᑤ⢽⣀⣄s\xf4ᚧir;櫰ot肻\xb7Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛\xf2−\xf0ઁĀdp⣩⣮els;抧f;쀀\ud835\udd5eĀct⣸⣽r;쀀\ud835\udcc2pos\xbbᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la\xbb˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉ro\xf8඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻\xa0ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸ui\xf6ୣĀei⩊⩎ar;椨\xed஘istĀ;s஠டr;쀀\ud835\udd2bȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lan\xf4௢i\xed௪Ā;rஶ⪁\xbbஷƀAap⪊⪍⪑r\xf2⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹r\xf2⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro\xf7⫁ightarro\xf7⪐ƀ;qs఻⪺⫪lan\xf4ౕĀ;sౕ⫴\xbbశi\xedౝĀ;rవ⫾iĀ;eచథi\xe4ඐĀpt⬌⬑f;쀀\ud835\udd5f膀\xac;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lle\xec୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳u\xe5ಥĀ;cಘ⭸Ā;eಒ⭽\xf1ಘȀAait⮈⮋⮝⮧r\xf2⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow\xbb⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉u\xe5൅;쀀\ud835\udcc3ortɭ⬅\0\0⯖ar\xe1⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭\xe5೸\xe5ഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗ\xf1സȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇ\xecௗlde耻\xf1䃱\xe7ృiangleĀlrⱒⱜeftĀ;eచⱚ\xf1దightĀ;eೋⱥ\xf1೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻\xf3䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻\xf4䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀\ud835\udd2cͯ⵹\0\0⵼\0ⶂn;䋛ave耻\xf2䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨr\xf2᪀Āir⶝ⶠr;榾oss;榻n\xe5๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀\ud835\udd60ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨r\xf2᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f\xbbⷿ耻\xaa䂪耻\xba䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧\xf2⸁ash耻\xf8䃸l;折iŬⸯ⸴de耻\xf5䃵esĀ;aǛ⸺s;樶ml耻\xf6䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀\xb6;l⹭⹮䂶le\xecЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀\ud835\udd2dƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕ma\xf4੶ne;明ƀ;tv⺿⻀⻈䏀chfork\xbb´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎\xf6⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻\xb1ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀\ud835\udd61nd耻\xa3䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷u\xe5໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾ppro\xf8⽃urlye\xf1໙\xf1໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨i\xedໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺\xf0⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴\xef໻rel;抰Āci⿀⿅r;쀀\ud835\udcc5;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀\ud835\udd2epf;쀀\ud835\udd62rime;恗cr;쀀\ud835\udcc6ƀaeo⿸〉〓tĀei⿾々rnion\xf3ڰnt;樖stĀ;e【】䀿\xf1Ἑ\xf4༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがr\xf2Ⴓ\xf2ϝail;検ar\xf2ᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕i\xe3ᅮmptyv;榳gȀ;del࿑らるろ;榒;榥\xe5࿑uo耻\xbb䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞\xeb≝\xf0✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶al\xf3༞ƀabrョリヮr\xf2៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗\xec࿲\xe2ヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜn\xe5Ⴛar\xf4ྩt;断ƀilrㅩဣㅮsht;楽;쀀\ud835\udd2fĀaoㅷㆆrĀduㅽㅿ\xbbѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭa\xe9トarpoonĀduㆻㆿow\xeeㅾp\xbb႒eftĀah㇊㇐rrow\xf3࿪arpoon\xf3Ցightarrows;應quigarro\xf7ニhreetimes;拌g;䋚ingdotse\xf1ἲƀahm㈍㈐㈓r\xf2࿪a\xf2Ց;怏oustĀ;a㈞㈟掱che\xbb㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾r\xebဃƀafl㉇㉊㉎r;榆;쀀\ud835\udd63us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒ar\xf2㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀\ud835\udcc7Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠re\xe5ㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛qu\xef➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡u\xe5ᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓i\xedሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒\xeb∨Ā;oਸ਼਴t耻\xa7䂧i;䀻war;椩mĀin㍩\xf0nu\xf3\xf1t;朶rĀ;o㍶⁕쀀\ud835\udd30Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜i\xe4ᑤara\xec⹯耻\xad䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲ar\xf2ᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetm\xe9㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀\ud835\udd64aĀdr㑍ЂesĀ;u㑔㑕晠it\xbb㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍\xf1ᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝\xf1ᆮƀ;afᅻ㒦ְrť㒫ֱ\xbbᅼar\xf2ᅈȀcemt㒹㒾㓂㓅r;쀀\ud835\udcc8tm\xee\xf1i\xec㐕ar\xe6ᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psilo\xeeỠh\xe9⺯s\xbb⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦ppro\xf8㋺urlye\xf1ᇾ\xf1ᇳƀaes㖂㖈㌛ppro\xf8㌚q\xf1㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻\xb9䂹耻\xb2䂲耻\xb3䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨\xeb∮Ā;oਫ਩war;椪lig耻\xdf䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄r\xeb๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀\ud835\udd31Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮ppro\xf8዁im\xbbኬs\xf0ኞĀas㚺㚮\xf0዁rn耻\xfe䃾Ǭ̟㛆⋧es膀\xd7;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀\xe1⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀\ud835\udd65rk;櫚\xe1㍢rime;怴ƀaip㜏㜒㝤d\xe5ቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own\xbbᶻeftĀ;e⠀㜾\xf1म;扜ightĀ;e㊪㝋\xf1ၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀\ud835\udcc9;䑆cy;䑛rok;䅧Āio㞋㞎x\xf4᝷headĀlr㞗㞠eftarro\xf7ࡏightarrow\xbbཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶r\xf2ϭar;楣Ācr㟜㟢ute耻\xfa䃺\xf2ᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻\xfb䃻;䑃ƀabh㠃㠆㠋r\xf2Ꭽlac;䅱a\xf2ᏃĀir㠓㠘sht;楾;쀀\ud835\udd32rave耻\xf9䃹š㠧㠱rĀlr㠬㠮\xbbॗ\xbbႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r\xbb㡆op;挏ri;旸Āal㡖㡚cr;䅫肻\xa8͉Āgp㡢㡦on;䅳f;쀀\ud835\udd66̀adhlsuᅋ㡸㡽፲㢑㢠own\xe1ᎳarpoonĀlr㢈㢌ef\xf4㠭igh\xf4㠯iƀ;hl㢙㢚㢜䏅\xbbᏺon\xbb㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r\xbb㢽op;挎ng;䅯ri;旹cr;쀀\ud835\udccaƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨\xbb᠓Āam㣯㣲r\xf2㢨l耻\xfc䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠r\xf2ϷarĀ;v㤦㤧櫨;櫩as\xe8ϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖app\xe1␕othin\xe7ẖƀhir㓫⻈㥙op\xf4⾵Ā;hᎷ㥢\xefㆍĀiu㥩㥭gm\xe1㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟et\xe1㚜iangleĀlr㦪㦯eft\xbbथight\xbbၑy;䐲ash\xbbံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨa\xf2ᑩr;쀀\ud835\udd33tr\xe9㦮suĀbp㧯㧱\xbbജ\xbb൙pf;쀀\ud835\udd67ro\xf0໻tr\xe9㦴Ācu㨆㨋r;쀀\ud835\udccbĀbp㨐㨘nĀEe㦀㨖\xbb㥾nĀEe㦒㨞\xbb㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀\ud835\udd34pf;쀀\ud835\udd68Ā;eᑹ㩦at\xe8ᑹcr;쀀\ud835\udcccૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tr\xe9៑r;쀀\ud835\udd35ĀAa㪔㪗r\xf2σr\xf2৶;䎾ĀAa㪡㪤r\xf2θr\xf2৫a\xf0✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀\ud835\udd69im\xe5ឲĀAa㫇㫊r\xf2ώr\xf2ਁĀcq㫒ីr;쀀\ud835\udccdĀpt៖㫜r\xe9។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻\xfd䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻\xa5䂥r;쀀\ud835\udd36cy;䑗pf;쀀\ud835\udd6acr;쀀\ud835\udcceĀcm㬦㬩y;䑎l耻\xff䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡tr\xe6ᕟa;䎶r;쀀\ud835\udd37cy;䐶grarr;懝pf;쀀\ud835\udd6bcr;쀀\ud835\udccfĀjn㮅㮇;怍j;怌'
            .split("")
            .map((e) => e.charCodeAt(0))
        ),
        eE = new Uint16Array(
          "Ȁaglq	\x15\x18\x1bɭ\x0f\0\0\x12p;䀦os;䀧t;䀾t;䀼uot;䀢"
            .split("")
            .map((e) => e.charCodeAt(0))
        );
      let eT = new Map([
          [0, 65533],
          [128, 8364],
          [130, 8218],
          [131, 402],
          [132, 8222],
          [133, 8230],
          [134, 8224],
          [135, 8225],
          [136, 710],
          [137, 8240],
          [138, 352],
          [139, 8249],
          [140, 338],
          [142, 381],
          [145, 8216],
          [146, 8217],
          [147, 8220],
          [148, 8221],
          [149, 8226],
          [150, 8211],
          [151, 8212],
          [152, 732],
          [153, 8482],
          [154, 353],
          [155, 8250],
          [156, 339],
          [158, 382],
          [159, 376],
        ]),
        eA =
          null !== (D = String.fromCodePoint) && void 0 !== D
            ? D
            : function (e) {
                let t = "";
                return (
                  e > 65535 &&
                    ((e -= 65536),
                    (t += String.fromCharCode(((e >>> 10) & 1023) | 55296)),
                    (e = 56320 | (1023 & e))),
                  (t += String.fromCharCode(e))
                );
              };
      function eb(e) {
        return e >= y.ZERO && e <= y.NINE;
      }
      ((o = y || (y = {}))[(o.NUM = 35)] = "NUM"),
        (o[(o.SEMI = 59)] = "SEMI"),
        (o[(o.EQUALS = 61)] = "EQUALS"),
        (o[(o.ZERO = 48)] = "ZERO"),
        (o[(o.NINE = 57)] = "NINE"),
        (o[(o.LOWER_A = 97)] = "LOWER_A"),
        (o[(o.LOWER_F = 102)] = "LOWER_F"),
        (o[(o.LOWER_X = 120)] = "LOWER_X"),
        (o[(o.LOWER_Z = 122)] = "LOWER_Z"),
        (o[(o.UPPER_A = 65)] = "UPPER_A"),
        (o[(o.UPPER_F = 70)] = "UPPER_F"),
        (o[(o.UPPER_Z = 90)] = "UPPER_Z"),
        ((s = _ || (_ = {}))[(s.VALUE_LENGTH = 49152)] = "VALUE_LENGTH"),
        (s[(s.BRANCH_LENGTH = 16256)] = "BRANCH_LENGTH"),
        (s[(s.JUMP_TABLE = 127)] = "JUMP_TABLE"),
        ((l = S || (S = {}))[(l.EntityStart = 0)] = "EntityStart"),
        (l[(l.NumericStart = 1)] = "NumericStart"),
        (l[(l.NumericDecimal = 2)] = "NumericDecimal"),
        (l[(l.NumericHex = 3)] = "NumericHex"),
        (l[(l.NamedEntity = 4)] = "NamedEntity"),
        ((c = C || (C = {}))[(c.Legacy = 0)] = "Legacy"),
        (c[(c.Strict = 1)] = "Strict"),
        (c[(c.Attribute = 2)] = "Attribute");
      class eD {
        constructor(e, t, r) {
          (this.decodeTree = e),
            (this.emitCodePoint = t),
            (this.errors = r),
            (this.state = S.EntityStart),
            (this.consumed = 1),
            (this.result = 0),
            (this.treeIndex = 0),
            (this.excess = 1),
            (this.decodeMode = C.Strict);
        }
        startEntity(e) {
          (this.decodeMode = e),
            (this.state = S.EntityStart),
            (this.result = 0),
            (this.treeIndex = 0),
            (this.excess = 1),
            (this.consumed = 1);
        }
        write(e, t) {
          switch (this.state) {
            case S.EntityStart:
              if (e.charCodeAt(t) === y.NUM)
                return (
                  (this.state = S.NumericStart),
                  (this.consumed += 1),
                  this.stateNumericStart(e, t + 1)
                );
              return (this.state = S.NamedEntity), this.stateNamedEntity(e, t);
            case S.NumericStart:
              return this.stateNumericStart(e, t);
            case S.NumericDecimal:
              return this.stateNumericDecimal(e, t);
            case S.NumericHex:
              return this.stateNumericHex(e, t);
            case S.NamedEntity:
              return this.stateNamedEntity(e, t);
          }
        }
        stateNumericStart(e, t) {
          return t >= e.length
            ? -1
            : (32 | e.charCodeAt(t)) === y.LOWER_X
            ? ((this.state = S.NumericHex),
              (this.consumed += 1),
              this.stateNumericHex(e, t + 1))
            : ((this.state = S.NumericDecimal), this.stateNumericDecimal(e, t));
        }
        addToNumericResult(e, t, r, n) {
          if (t !== r) {
            let a = r - t;
            (this.result =
              this.result * Math.pow(n, a) + parseInt(e.substr(t, a), n)),
              (this.consumed += a);
          }
        }
        stateNumericHex(e, t) {
          let r = t;
          for (; t < e.length; ) {
            var n;
            let a = e.charCodeAt(t);
            if (
              !eb(a) &&
              (!((n = a) >= y.UPPER_A) || !(n <= y.UPPER_F)) &&
              (!(n >= y.LOWER_A) || !(n <= y.LOWER_F))
            )
              return (
                this.addToNumericResult(e, r, t, 16),
                this.emitNumericEntity(a, 3)
              );
            t += 1;
          }
          return this.addToNumericResult(e, r, t, 16), -1;
        }
        stateNumericDecimal(e, t) {
          let r = t;
          for (; t < e.length; ) {
            let n = e.charCodeAt(t);
            if (!eb(n))
              return (
                this.addToNumericResult(e, r, t, 10),
                this.emitNumericEntity(n, 2)
              );
            t += 1;
          }
          return this.addToNumericResult(e, r, t, 10), -1;
        }
        emitNumericEntity(e, t) {
          var r, n, a;
          if (this.consumed <= t)
            return (
              null === (r = this.errors) ||
                void 0 === r ||
                r.absenceOfDigitsInNumericCharacterReference(this.consumed),
              0
            );
          if (e === y.SEMI) this.consumed += 1;
          else if (this.decodeMode === C.Strict) return 0;
          return (
            this.emitCodePoint(
              ((n = this.result) >= 55296 && n <= 57343) || n > 1114111
                ? 65533
                : null !== (a = eT.get(n)) && void 0 !== a
                ? a
                : n,
              this.consumed
            ),
            this.errors &&
              (e !== y.SEMI &&
                this.errors.missingSemicolonAfterCharacterReference(),
              this.errors.validateNumericCharacterReference(this.result)),
            this.consumed
          );
        }
        stateNamedEntity(e, t) {
          let { decodeTree: r } = this,
            n = r[this.treeIndex],
            a = (n & _.VALUE_LENGTH) >> 14;
          for (; t < e.length; t++, this.excess++) {
            let i = e.charCodeAt(t);
            if (
              ((this.treeIndex = (function (e, t, r, n) {
                let a = (t & _.BRANCH_LENGTH) >> 7,
                  i = t & _.JUMP_TABLE;
                if (0 === a) return 0 !== i && n === i ? r : -1;
                if (i) {
                  let t = n - i;
                  return t < 0 || t >= a ? -1 : e[r + t] - 1;
                }
                let o = r,
                  s = o + a - 1;
                for (; o <= s; ) {
                  let t = (o + s) >>> 1,
                    r = e[t];
                  if (r < n) o = t + 1;
                  else {
                    if (!(r > n)) return e[t + a];
                    s = t - 1;
                  }
                }
                return -1;
              })(r, n, this.treeIndex + Math.max(1, a), i)),
              this.treeIndex < 0)
            )
              return 0 === this.result ||
                (this.decodeMode === C.Attribute &&
                  (0 === a ||
                    (function (e) {
                      var t;
                      return (
                        e === y.EQUALS ||
                        ((t = e) >= y.UPPER_A && t <= y.UPPER_Z) ||
                        (t >= y.LOWER_A && t <= y.LOWER_Z) ||
                        eb(t)
                      );
                    })(i)))
                ? 0
                : this.emitNotTerminatedNamedEntity();
            if (0 != (a = ((n = r[this.treeIndex]) & _.VALUE_LENGTH) >> 14)) {
              if (i === y.SEMI)
                return this.emitNamedEntityData(
                  this.treeIndex,
                  a,
                  this.consumed + this.excess
                );
              this.decodeMode !== C.Strict &&
                ((this.result = this.treeIndex),
                (this.consumed += this.excess),
                (this.excess = 0));
            }
          }
          return -1;
        }
        emitNotTerminatedNamedEntity() {
          var e;
          let { result: t, decodeTree: r } = this,
            n = (r[t] & _.VALUE_LENGTH) >> 14;
          return (
            this.emitNamedEntityData(t, n, this.consumed),
            null === (e = this.errors) ||
              void 0 === e ||
              e.missingSemicolonAfterCharacterReference(),
            this.consumed
          );
        }
        emitNamedEntityData(e, t, r) {
          let { decodeTree: n } = this;
          return (
            this.emitCodePoint(1 === t ? n[e] & ~_.VALUE_LENGTH : n[e + 1], r),
            3 === t && this.emitCodePoint(n[e + 2], r),
            r
          );
        }
        end() {
          var e;
          switch (this.state) {
            case S.NamedEntity:
              return 0 !== this.result &&
                (this.decodeMode !== C.Attribute ||
                  this.result === this.treeIndex)
                ? this.emitNotTerminatedNamedEntity()
                : 0;
            case S.NumericDecimal:
              return this.emitNumericEntity(0, 2);
            case S.NumericHex:
              return this.emitNumericEntity(0, 3);
            case S.NumericStart:
              return (
                null === (e = this.errors) ||
                  void 0 === e ||
                  e.absenceOfDigitsInNumericCharacterReference(this.consumed),
                0
              );
            case S.EntityStart:
              return 0;
          }
        }
      }
      function ey(e) {
        let t = "",
          r = new eD(e, (e) => (t += eA(e)));
        return function (e, n) {
          let a = 0,
            i = 0;
          for (; (i = e.indexOf("&", i)) >= 0; ) {
            (t += e.slice(a, i)), r.startEntity(n);
            let o = r.write(e, i + 1);
            if (o < 0) {
              a = i + r.end();
              break;
            }
            (a = i + o), (i = 0 === o ? a + 1 : a);
          }
          let o = t + e.slice(a);
          return (t = ""), o;
        };
      }
      ey(eg),
        ey(eE),
        ((u = k || (k = {})).HTML = "http://www.w3.org/1999/xhtml"),
        (u.MATHML = "http://www.w3.org/1998/Math/MathML"),
        (u.SVG = "http://www.w3.org/2000/svg"),
        (u.XLINK = "http://www.w3.org/1999/xlink"),
        (u.XML = "http://www.w3.org/XML/1998/namespace"),
        (u.XMLNS = "http://www.w3.org/2000/xmlns/"),
        ((p = N || (N = {})).TYPE = "type"),
        (p.ACTION = "action"),
        (p.ENCODING = "encoding"),
        (p.PROMPT = "prompt"),
        (p.NAME = "name"),
        (p.COLOR = "color"),
        (p.FACE = "face"),
        (p.SIZE = "size"),
        ((d = I || (I = {})).NO_QUIRKS = "no-quirks"),
        (d.QUIRKS = "quirks"),
        (d.LIMITED_QUIRKS = "limited-quirks"),
        ((h = v || (v = {})).A = "a"),
        (h.ADDRESS = "address"),
        (h.ANNOTATION_XML = "annotation-xml"),
        (h.APPLET = "applet"),
        (h.AREA = "area"),
        (h.ARTICLE = "article"),
        (h.ASIDE = "aside"),
        (h.B = "b"),
        (h.BASE = "base"),
        (h.BASEFONT = "basefont"),
        (h.BGSOUND = "bgsound"),
        (h.BIG = "big"),
        (h.BLOCKQUOTE = "blockquote"),
        (h.BODY = "body"),
        (h.BR = "br"),
        (h.BUTTON = "button"),
        (h.CAPTION = "caption"),
        (h.CENTER = "center"),
        (h.CODE = "code"),
        (h.COL = "col"),
        (h.COLGROUP = "colgroup"),
        (h.DD = "dd"),
        (h.DESC = "desc"),
        (h.DETAILS = "details"),
        (h.DIALOG = "dialog"),
        (h.DIR = "dir"),
        (h.DIV = "div"),
        (h.DL = "dl"),
        (h.DT = "dt"),
        (h.EM = "em"),
        (h.EMBED = "embed"),
        (h.FIELDSET = "fieldset"),
        (h.FIGCAPTION = "figcaption"),
        (h.FIGURE = "figure"),
        (h.FONT = "font"),
        (h.FOOTER = "footer"),
        (h.FOREIGN_OBJECT = "foreignObject"),
        (h.FORM = "form"),
        (h.FRAME = "frame"),
        (h.FRAMESET = "frameset"),
        (h.H1 = "h1"),
        (h.H2 = "h2"),
        (h.H3 = "h3"),
        (h.H4 = "h4"),
        (h.H5 = "h5"),
        (h.H6 = "h6"),
        (h.HEAD = "head"),
        (h.HEADER = "header"),
        (h.HGROUP = "hgroup"),
        (h.HR = "hr"),
        (h.HTML = "html"),
        (h.I = "i"),
        (h.IMG = "img"),
        (h.IMAGE = "image"),
        (h.INPUT = "input"),
        (h.IFRAME = "iframe"),
        (h.KEYGEN = "keygen"),
        (h.LABEL = "label"),
        (h.LI = "li"),
        (h.LINK = "link"),
        (h.LISTING = "listing"),
        (h.MAIN = "main"),
        (h.MALIGNMARK = "malignmark"),
        (h.MARQUEE = "marquee"),
        (h.MATH = "math"),
        (h.MENU = "menu"),
        (h.META = "meta"),
        (h.MGLYPH = "mglyph"),
        (h.MI = "mi"),
        (h.MO = "mo"),
        (h.MN = "mn"),
        (h.MS = "ms"),
        (h.MTEXT = "mtext"),
        (h.NAV = "nav"),
        (h.NOBR = "nobr"),
        (h.NOFRAMES = "noframes"),
        (h.NOEMBED = "noembed"),
        (h.NOSCRIPT = "noscript"),
        (h.OBJECT = "object"),
        (h.OL = "ol"),
        (h.OPTGROUP = "optgroup"),
        (h.OPTION = "option"),
        (h.P = "p"),
        (h.PARAM = "param"),
        (h.PLAINTEXT = "plaintext"),
        (h.PRE = "pre"),
        (h.RB = "rb"),
        (h.RP = "rp"),
        (h.RT = "rt"),
        (h.RTC = "rtc"),
        (h.RUBY = "ruby"),
        (h.S = "s"),
        (h.SCRIPT = "script"),
        (h.SEARCH = "search"),
        (h.SECTION = "section"),
        (h.SELECT = "select"),
        (h.SOURCE = "source"),
        (h.SMALL = "small"),
        (h.SPAN = "span"),
        (h.STRIKE = "strike"),
        (h.STRONG = "strong"),
        (h.STYLE = "style"),
        (h.SUB = "sub"),
        (h.SUMMARY = "summary"),
        (h.SUP = "sup"),
        (h.TABLE = "table"),
        (h.TBODY = "tbody"),
        (h.TEMPLATE = "template"),
        (h.TEXTAREA = "textarea"),
        (h.TFOOT = "tfoot"),
        (h.TD = "td"),
        (h.TH = "th"),
        (h.THEAD = "thead"),
        (h.TITLE = "title"),
        (h.TR = "tr"),
        (h.TRACK = "track"),
        (h.TT = "tt"),
        (h.U = "u"),
        (h.UL = "ul"),
        (h.SVG = "svg"),
        (h.VAR = "var"),
        (h.WBR = "wbr"),
        (h.XMP = "xmp"),
        ((f = O || (O = {}))[(f.UNKNOWN = 0)] = "UNKNOWN"),
        (f[(f.A = 1)] = "A"),
        (f[(f.ADDRESS = 2)] = "ADDRESS"),
        (f[(f.ANNOTATION_XML = 3)] = "ANNOTATION_XML"),
        (f[(f.APPLET = 4)] = "APPLET"),
        (f[(f.AREA = 5)] = "AREA"),
        (f[(f.ARTICLE = 6)] = "ARTICLE"),
        (f[(f.ASIDE = 7)] = "ASIDE"),
        (f[(f.B = 8)] = "B"),
        (f[(f.BASE = 9)] = "BASE"),
        (f[(f.BASEFONT = 10)] = "BASEFONT"),
        (f[(f.BGSOUND = 11)] = "BGSOUND"),
        (f[(f.BIG = 12)] = "BIG"),
        (f[(f.BLOCKQUOTE = 13)] = "BLOCKQUOTE"),
        (f[(f.BODY = 14)] = "BODY"),
        (f[(f.BR = 15)] = "BR"),
        (f[(f.BUTTON = 16)] = "BUTTON"),
        (f[(f.CAPTION = 17)] = "CAPTION"),
        (f[(f.CENTER = 18)] = "CENTER"),
        (f[(f.CODE = 19)] = "CODE"),
        (f[(f.COL = 20)] = "COL"),
        (f[(f.COLGROUP = 21)] = "COLGROUP"),
        (f[(f.DD = 22)] = "DD"),
        (f[(f.DESC = 23)] = "DESC"),
        (f[(f.DETAILS = 24)] = "DETAILS"),
        (f[(f.DIALOG = 25)] = "DIALOG"),
        (f[(f.DIR = 26)] = "DIR"),
        (f[(f.DIV = 27)] = "DIV"),
        (f[(f.DL = 28)] = "DL"),
        (f[(f.DT = 29)] = "DT"),
        (f[(f.EM = 30)] = "EM"),
        (f[(f.EMBED = 31)] = "EMBED"),
        (f[(f.FIELDSET = 32)] = "FIELDSET"),
        (f[(f.FIGCAPTION = 33)] = "FIGCAPTION"),
        (f[(f.FIGURE = 34)] = "FIGURE"),
        (f[(f.FONT = 35)] = "FONT"),
        (f[(f.FOOTER = 36)] = "FOOTER"),
        (f[(f.FOREIGN_OBJECT = 37)] = "FOREIGN_OBJECT"),
        (f[(f.FORM = 38)] = "FORM"),
        (f[(f.FRAME = 39)] = "FRAME"),
        (f[(f.FRAMESET = 40)] = "FRAMESET"),
        (f[(f.H1 = 41)] = "H1"),
        (f[(f.H2 = 42)] = "H2"),
        (f[(f.H3 = 43)] = "H3"),
        (f[(f.H4 = 44)] = "H4"),
        (f[(f.H5 = 45)] = "H5"),
        (f[(f.H6 = 46)] = "H6"),
        (f[(f.HEAD = 47)] = "HEAD"),
        (f[(f.HEADER = 48)] = "HEADER"),
        (f[(f.HGROUP = 49)] = "HGROUP"),
        (f[(f.HR = 50)] = "HR"),
        (f[(f.HTML = 51)] = "HTML"),
        (f[(f.I = 52)] = "I"),
        (f[(f.IMG = 53)] = "IMG"),
        (f[(f.IMAGE = 54)] = "IMAGE"),
        (f[(f.INPUT = 55)] = "INPUT"),
        (f[(f.IFRAME = 56)] = "IFRAME"),
        (f[(f.KEYGEN = 57)] = "KEYGEN"),
        (f[(f.LABEL = 58)] = "LABEL"),
        (f[(f.LI = 59)] = "LI"),
        (f[(f.LINK = 60)] = "LINK"),
        (f[(f.LISTING = 61)] = "LISTING"),
        (f[(f.MAIN = 62)] = "MAIN"),
        (f[(f.MALIGNMARK = 63)] = "MALIGNMARK"),
        (f[(f.MARQUEE = 64)] = "MARQUEE"),
        (f[(f.MATH = 65)] = "MATH"),
        (f[(f.MENU = 66)] = "MENU"),
        (f[(f.META = 67)] = "META"),
        (f[(f.MGLYPH = 68)] = "MGLYPH"),
        (f[(f.MI = 69)] = "MI"),
        (f[(f.MO = 70)] = "MO"),
        (f[(f.MN = 71)] = "MN"),
        (f[(f.MS = 72)] = "MS"),
        (f[(f.MTEXT = 73)] = "MTEXT"),
        (f[(f.NAV = 74)] = "NAV"),
        (f[(f.NOBR = 75)] = "NOBR"),
        (f[(f.NOFRAMES = 76)] = "NOFRAMES"),
        (f[(f.NOEMBED = 77)] = "NOEMBED"),
        (f[(f.NOSCRIPT = 78)] = "NOSCRIPT"),
        (f[(f.OBJECT = 79)] = "OBJECT"),
        (f[(f.OL = 80)] = "OL"),
        (f[(f.OPTGROUP = 81)] = "OPTGROUP"),
        (f[(f.OPTION = 82)] = "OPTION"),
        (f[(f.P = 83)] = "P"),
        (f[(f.PARAM = 84)] = "PARAM"),
        (f[(f.PLAINTEXT = 85)] = "PLAINTEXT"),
        (f[(f.PRE = 86)] = "PRE"),
        (f[(f.RB = 87)] = "RB"),
        (f[(f.RP = 88)] = "RP"),
        (f[(f.RT = 89)] = "RT"),
        (f[(f.RTC = 90)] = "RTC"),
        (f[(f.RUBY = 91)] = "RUBY"),
        (f[(f.S = 92)] = "S"),
        (f[(f.SCRIPT = 93)] = "SCRIPT"),
        (f[(f.SEARCH = 94)] = "SEARCH"),
        (f[(f.SECTION = 95)] = "SECTION"),
        (f[(f.SELECT = 96)] = "SELECT"),
        (f[(f.SOURCE = 97)] = "SOURCE"),
        (f[(f.SMALL = 98)] = "SMALL"),
        (f[(f.SPAN = 99)] = "SPAN"),
        (f[(f.STRIKE = 100)] = "STRIKE"),
        (f[(f.STRONG = 101)] = "STRONG"),
        (f[(f.STYLE = 102)] = "STYLE"),
        (f[(f.SUB = 103)] = "SUB"),
        (f[(f.SUMMARY = 104)] = "SUMMARY"),
        (f[(f.SUP = 105)] = "SUP"),
        (f[(f.TABLE = 106)] = "TABLE"),
        (f[(f.TBODY = 107)] = "TBODY"),
        (f[(f.TEMPLATE = 108)] = "TEMPLATE"),
        (f[(f.TEXTAREA = 109)] = "TEXTAREA"),
        (f[(f.TFOOT = 110)] = "TFOOT"),
        (f[(f.TD = 111)] = "TD"),
        (f[(f.TH = 112)] = "TH"),
        (f[(f.THEAD = 113)] = "THEAD"),
        (f[(f.TITLE = 114)] = "TITLE"),
        (f[(f.TR = 115)] = "TR"),
        (f[(f.TRACK = 116)] = "TRACK"),
        (f[(f.TT = 117)] = "TT"),
        (f[(f.U = 118)] = "U"),
        (f[(f.UL = 119)] = "UL"),
        (f[(f.SVG = 120)] = "SVG"),
        (f[(f.VAR = 121)] = "VAR"),
        (f[(f.WBR = 122)] = "WBR"),
        (f[(f.XMP = 123)] = "XMP");
      let e_ = new Map([
        [v.A, O.A],
        [v.ADDRESS, O.ADDRESS],
        [v.ANNOTATION_XML, O.ANNOTATION_XML],
        [v.APPLET, O.APPLET],
        [v.AREA, O.AREA],
        [v.ARTICLE, O.ARTICLE],
        [v.ASIDE, O.ASIDE],
        [v.B, O.B],
        [v.BASE, O.BASE],
        [v.BASEFONT, O.BASEFONT],
        [v.BGSOUND, O.BGSOUND],
        [v.BIG, O.BIG],
        [v.BLOCKQUOTE, O.BLOCKQUOTE],
        [v.BODY, O.BODY],
        [v.BR, O.BR],
        [v.BUTTON, O.BUTTON],
        [v.CAPTION, O.CAPTION],
        [v.CENTER, O.CENTER],
        [v.CODE, O.CODE],
        [v.COL, O.COL],
        [v.COLGROUP, O.COLGROUP],
        [v.DD, O.DD],
        [v.DESC, O.DESC],
        [v.DETAILS, O.DETAILS],
        [v.DIALOG, O.DIALOG],
        [v.DIR, O.DIR],
        [v.DIV, O.DIV],
        [v.DL, O.DL],
        [v.DT, O.DT],
        [v.EM, O.EM],
        [v.EMBED, O.EMBED],
        [v.FIELDSET, O.FIELDSET],
        [v.FIGCAPTION, O.FIGCAPTION],
        [v.FIGURE, O.FIGURE],
        [v.FONT, O.FONT],
        [v.FOOTER, O.FOOTER],
        [v.FOREIGN_OBJECT, O.FOREIGN_OBJECT],
        [v.FORM, O.FORM],
        [v.FRAME, O.FRAME],
        [v.FRAMESET, O.FRAMESET],
        [v.H1, O.H1],
        [v.H2, O.H2],
        [v.H3, O.H3],
        [v.H4, O.H4],
        [v.H5, O.H5],
        [v.H6, O.H6],
        [v.HEAD, O.HEAD],
        [v.HEADER, O.HEADER],
        [v.HGROUP, O.HGROUP],
        [v.HR, O.HR],
        [v.HTML, O.HTML],
        [v.I, O.I],
        [v.IMG, O.IMG],
        [v.IMAGE, O.IMAGE],
        [v.INPUT, O.INPUT],
        [v.IFRAME, O.IFRAME],
        [v.KEYGEN, O.KEYGEN],
        [v.LABEL, O.LABEL],
        [v.LI, O.LI],
        [v.LINK, O.LINK],
        [v.LISTING, O.LISTING],
        [v.MAIN, O.MAIN],
        [v.MALIGNMARK, O.MALIGNMARK],
        [v.MARQUEE, O.MARQUEE],
        [v.MATH, O.MATH],
        [v.MENU, O.MENU],
        [v.META, O.META],
        [v.MGLYPH, O.MGLYPH],
        [v.MI, O.MI],
        [v.MO, O.MO],
        [v.MN, O.MN],
        [v.MS, O.MS],
        [v.MTEXT, O.MTEXT],
        [v.NAV, O.NAV],
        [v.NOBR, O.NOBR],
        [v.NOFRAMES, O.NOFRAMES],
        [v.NOEMBED, O.NOEMBED],
        [v.NOSCRIPT, O.NOSCRIPT],
        [v.OBJECT, O.OBJECT],
        [v.OL, O.OL],
        [v.OPTGROUP, O.OPTGROUP],
        [v.OPTION, O.OPTION],
        [v.P, O.P],
        [v.PARAM, O.PARAM],
        [v.PLAINTEXT, O.PLAINTEXT],
        [v.PRE, O.PRE],
        [v.RB, O.RB],
        [v.RP, O.RP],
        [v.RT, O.RT],
        [v.RTC, O.RTC],
        [v.RUBY, O.RUBY],
        [v.S, O.S],
        [v.SCRIPT, O.SCRIPT],
        [v.SEARCH, O.SEARCH],
        [v.SECTION, O.SECTION],
        [v.SELECT, O.SELECT],
        [v.SOURCE, O.SOURCE],
        [v.SMALL, O.SMALL],
        [v.SPAN, O.SPAN],
        [v.STRIKE, O.STRIKE],
        [v.STRONG, O.STRONG],
        [v.STYLE, O.STYLE],
        [v.SUB, O.SUB],
        [v.SUMMARY, O.SUMMARY],
        [v.SUP, O.SUP],
        [v.TABLE, O.TABLE],
        [v.TBODY, O.TBODY],
        [v.TEMPLATE, O.TEMPLATE],
        [v.TEXTAREA, O.TEXTAREA],
        [v.TFOOT, O.TFOOT],
        [v.TD, O.TD],
        [v.TH, O.TH],
        [v.THEAD, O.THEAD],
        [v.TITLE, O.TITLE],
        [v.TR, O.TR],
        [v.TRACK, O.TRACK],
        [v.TT, O.TT],
        [v.U, O.U],
        [v.UL, O.UL],
        [v.SVG, O.SVG],
        [v.VAR, O.VAR],
        [v.WBR, O.WBR],
        [v.XMP, O.XMP],
      ]);
      function eS(e) {
        var t;
        return null !== (t = e_.get(e)) && void 0 !== t ? t : O.UNKNOWN;
      }
      let eC = O,
        ek = {
          [k.HTML]: new Set([
            eC.ADDRESS,
            eC.APPLET,
            eC.AREA,
            eC.ARTICLE,
            eC.ASIDE,
            eC.BASE,
            eC.BASEFONT,
            eC.BGSOUND,
            eC.BLOCKQUOTE,
            eC.BODY,
            eC.BR,
            eC.BUTTON,
            eC.CAPTION,
            eC.CENTER,
            eC.COL,
            eC.COLGROUP,
            eC.DD,
            eC.DETAILS,
            eC.DIR,
            eC.DIV,
            eC.DL,
            eC.DT,
            eC.EMBED,
            eC.FIELDSET,
            eC.FIGCAPTION,
            eC.FIGURE,
            eC.FOOTER,
            eC.FORM,
            eC.FRAME,
            eC.FRAMESET,
            eC.H1,
            eC.H2,
            eC.H3,
            eC.H4,
            eC.H5,
            eC.H6,
            eC.HEAD,
            eC.HEADER,
            eC.HGROUP,
            eC.HR,
            eC.HTML,
            eC.IFRAME,
            eC.IMG,
            eC.INPUT,
            eC.LI,
            eC.LINK,
            eC.LISTING,
            eC.MAIN,
            eC.MARQUEE,
            eC.MENU,
            eC.META,
            eC.NAV,
            eC.NOEMBED,
            eC.NOFRAMES,
            eC.NOSCRIPT,
            eC.OBJECT,
            eC.OL,
            eC.P,
            eC.PARAM,
            eC.PLAINTEXT,
            eC.PRE,
            eC.SCRIPT,
            eC.SECTION,
            eC.SELECT,
            eC.SOURCE,
            eC.STYLE,
            eC.SUMMARY,
            eC.TABLE,
            eC.TBODY,
            eC.TD,
            eC.TEMPLATE,
            eC.TEXTAREA,
            eC.TFOOT,
            eC.TH,
            eC.THEAD,
            eC.TITLE,
            eC.TR,
            eC.TRACK,
            eC.UL,
            eC.WBR,
            eC.XMP,
          ]),
          [k.MATHML]: new Set([
            eC.MI,
            eC.MO,
            eC.MN,
            eC.MS,
            eC.MTEXT,
            eC.ANNOTATION_XML,
          ]),
          [k.SVG]: new Set([eC.TITLE, eC.FOREIGN_OBJECT, eC.DESC]),
          [k.XLINK]: new Set(),
          [k.XML]: new Set(),
          [k.XMLNS]: new Set(),
        },
        eN = new Set([eC.H1, eC.H2, eC.H3, eC.H4, eC.H5, eC.H6]);
      v.STYLE,
        v.SCRIPT,
        v.XMP,
        v.IFRAME,
        v.NOEMBED,
        v.NOFRAMES,
        v.PLAINTEXT,
        ((m = R || (R = {}))[(m.DATA = 0)] = "DATA"),
        (m[(m.RCDATA = 1)] = "RCDATA"),
        (m[(m.RAWTEXT = 2)] = "RAWTEXT"),
        (m[(m.SCRIPT_DATA = 3)] = "SCRIPT_DATA"),
        (m[(m.PLAINTEXT = 4)] = "PLAINTEXT"),
        (m[(m.TAG_OPEN = 5)] = "TAG_OPEN"),
        (m[(m.END_TAG_OPEN = 6)] = "END_TAG_OPEN"),
        (m[(m.TAG_NAME = 7)] = "TAG_NAME"),
        (m[(m.RCDATA_LESS_THAN_SIGN = 8)] = "RCDATA_LESS_THAN_SIGN"),
        (m[(m.RCDATA_END_TAG_OPEN = 9)] = "RCDATA_END_TAG_OPEN"),
        (m[(m.RCDATA_END_TAG_NAME = 10)] = "RCDATA_END_TAG_NAME"),
        (m[(m.RAWTEXT_LESS_THAN_SIGN = 11)] = "RAWTEXT_LESS_THAN_SIGN"),
        (m[(m.RAWTEXT_END_TAG_OPEN = 12)] = "RAWTEXT_END_TAG_OPEN"),
        (m[(m.RAWTEXT_END_TAG_NAME = 13)] = "RAWTEXT_END_TAG_NAME"),
        (m[(m.SCRIPT_DATA_LESS_THAN_SIGN = 14)] = "SCRIPT_DATA_LESS_THAN_SIGN"),
        (m[(m.SCRIPT_DATA_END_TAG_OPEN = 15)] = "SCRIPT_DATA_END_TAG_OPEN"),
        (m[(m.SCRIPT_DATA_END_TAG_NAME = 16)] = "SCRIPT_DATA_END_TAG_NAME"),
        (m[(m.SCRIPT_DATA_ESCAPE_START = 17)] = "SCRIPT_DATA_ESCAPE_START"),
        (m[(m.SCRIPT_DATA_ESCAPE_START_DASH = 18)] =
          "SCRIPT_DATA_ESCAPE_START_DASH"),
        (m[(m.SCRIPT_DATA_ESCAPED = 19)] = "SCRIPT_DATA_ESCAPED"),
        (m[(m.SCRIPT_DATA_ESCAPED_DASH = 20)] = "SCRIPT_DATA_ESCAPED_DASH"),
        (m[(m.SCRIPT_DATA_ESCAPED_DASH_DASH = 21)] =
          "SCRIPT_DATA_ESCAPED_DASH_DASH"),
        (m[(m.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN = 22)] =
          "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN"),
        (m[(m.SCRIPT_DATA_ESCAPED_END_TAG_OPEN = 23)] =
          "SCRIPT_DATA_ESCAPED_END_TAG_OPEN"),
        (m[(m.SCRIPT_DATA_ESCAPED_END_TAG_NAME = 24)] =
          "SCRIPT_DATA_ESCAPED_END_TAG_NAME"),
        (m[(m.SCRIPT_DATA_DOUBLE_ESCAPE_START = 25)] =
          "SCRIPT_DATA_DOUBLE_ESCAPE_START"),
        (m[(m.SCRIPT_DATA_DOUBLE_ESCAPED = 26)] = "SCRIPT_DATA_DOUBLE_ESCAPED"),
        (m[(m.SCRIPT_DATA_DOUBLE_ESCAPED_DASH = 27)] =
          "SCRIPT_DATA_DOUBLE_ESCAPED_DASH"),
        (m[(m.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH = 28)] =
          "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH"),
        (m[(m.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN = 29)] =
          "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN"),
        (m[(m.SCRIPT_DATA_DOUBLE_ESCAPE_END = 30)] =
          "SCRIPT_DATA_DOUBLE_ESCAPE_END"),
        (m[(m.BEFORE_ATTRIBUTE_NAME = 31)] = "BEFORE_ATTRIBUTE_NAME"),
        (m[(m.ATTRIBUTE_NAME = 32)] = "ATTRIBUTE_NAME"),
        (m[(m.AFTER_ATTRIBUTE_NAME = 33)] = "AFTER_ATTRIBUTE_NAME"),
        (m[(m.BEFORE_ATTRIBUTE_VALUE = 34)] = "BEFORE_ATTRIBUTE_VALUE"),
        (m[(m.ATTRIBUTE_VALUE_DOUBLE_QUOTED = 35)] =
          "ATTRIBUTE_VALUE_DOUBLE_QUOTED"),
        (m[(m.ATTRIBUTE_VALUE_SINGLE_QUOTED = 36)] =
          "ATTRIBUTE_VALUE_SINGLE_QUOTED"),
        (m[(m.ATTRIBUTE_VALUE_UNQUOTED = 37)] = "ATTRIBUTE_VALUE_UNQUOTED"),
        (m[(m.AFTER_ATTRIBUTE_VALUE_QUOTED = 38)] =
          "AFTER_ATTRIBUTE_VALUE_QUOTED"),
        (m[(m.SELF_CLOSING_START_TAG = 39)] = "SELF_CLOSING_START_TAG"),
        (m[(m.BOGUS_COMMENT = 40)] = "BOGUS_COMMENT"),
        (m[(m.MARKUP_DECLARATION_OPEN = 41)] = "MARKUP_DECLARATION_OPEN"),
        (m[(m.COMMENT_START = 42)] = "COMMENT_START"),
        (m[(m.COMMENT_START_DASH = 43)] = "COMMENT_START_DASH"),
        (m[(m.COMMENT = 44)] = "COMMENT"),
        (m[(m.COMMENT_LESS_THAN_SIGN = 45)] = "COMMENT_LESS_THAN_SIGN"),
        (m[(m.COMMENT_LESS_THAN_SIGN_BANG = 46)] =
          "COMMENT_LESS_THAN_SIGN_BANG"),
        (m[(m.COMMENT_LESS_THAN_SIGN_BANG_DASH = 47)] =
          "COMMENT_LESS_THAN_SIGN_BANG_DASH"),
        (m[(m.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH = 48)] =
          "COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH"),
        (m[(m.COMMENT_END_DASH = 49)] = "COMMENT_END_DASH"),
        (m[(m.COMMENT_END = 50)] = "COMMENT_END"),
        (m[(m.COMMENT_END_BANG = 51)] = "COMMENT_END_BANG"),
        (m[(m.DOCTYPE = 52)] = "DOCTYPE"),
        (m[(m.BEFORE_DOCTYPE_NAME = 53)] = "BEFORE_DOCTYPE_NAME"),
        (m[(m.DOCTYPE_NAME = 54)] = "DOCTYPE_NAME"),
        (m[(m.AFTER_DOCTYPE_NAME = 55)] = "AFTER_DOCTYPE_NAME"),
        (m[(m.AFTER_DOCTYPE_PUBLIC_KEYWORD = 56)] =
          "AFTER_DOCTYPE_PUBLIC_KEYWORD"),
        (m[(m.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER = 57)] =
          "BEFORE_DOCTYPE_PUBLIC_IDENTIFIER"),
        (m[(m.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED = 58)] =
          "DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED"),
        (m[(m.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED = 59)] =
          "DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED"),
        (m[(m.AFTER_DOCTYPE_PUBLIC_IDENTIFIER = 60)] =
          "AFTER_DOCTYPE_PUBLIC_IDENTIFIER"),
        (m[(m.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS = 61)] =
          "BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS"),
        (m[(m.AFTER_DOCTYPE_SYSTEM_KEYWORD = 62)] =
          "AFTER_DOCTYPE_SYSTEM_KEYWORD"),
        (m[(m.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER = 63)] =
          "BEFORE_DOCTYPE_SYSTEM_IDENTIFIER"),
        (m[(m.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED = 64)] =
          "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED"),
        (m[(m.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED = 65)] =
          "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED"),
        (m[(m.AFTER_DOCTYPE_SYSTEM_IDENTIFIER = 66)] =
          "AFTER_DOCTYPE_SYSTEM_IDENTIFIER"),
        (m[(m.BOGUS_DOCTYPE = 67)] = "BOGUS_DOCTYPE"),
        (m[(m.CDATA_SECTION = 68)] = "CDATA_SECTION"),
        (m[(m.CDATA_SECTION_BRACKET = 69)] = "CDATA_SECTION_BRACKET"),
        (m[(m.CDATA_SECTION_END = 70)] = "CDATA_SECTION_END"),
        (m[(m.CHARACTER_REFERENCE = 71)] = "CHARACTER_REFERENCE"),
        (m[(m.AMBIGUOUS_AMPERSAND = 72)] = "AMBIGUOUS_AMPERSAND");
      let eI = {
        DATA: R.DATA,
        RCDATA: R.RCDATA,
        RAWTEXT: R.RAWTEXT,
        SCRIPT_DATA: R.SCRIPT_DATA,
        PLAINTEXT: R.PLAINTEXT,
        CDATA_SECTION: R.CDATA_SECTION,
      };
      function ev(e) {
        return e >= T.LATIN_CAPITAL_A && e <= T.LATIN_CAPITAL_Z;
      }
      function eO(e) {
        return (e >= T.LATIN_SMALL_A && e <= T.LATIN_SMALL_Z) || ev(e);
      }
      function eR(e) {
        return eO(e) || (e >= T.DIGIT_0 && e <= T.DIGIT_9);
      }
      function eL(e) {
        return (
          e === T.SPACE ||
          e === T.LINE_FEED ||
          e === T.TABULATION ||
          e === T.FORM_FEED
        );
      }
      function ex(e) {
        return eL(e) || e === T.SOLIDUS || e === T.GREATER_THAN_SIGN;
      }
      class ew {
        constructor(e, t) {
          (this.options = e),
            (this.handler = t),
            (this.paused = !1),
            (this.inLoop = !1),
            (this.inForeignNode = !1),
            (this.lastStartTagName = ""),
            (this.active = !1),
            (this.state = R.DATA),
            (this.returnState = R.DATA),
            (this.entityStartPos = 0),
            (this.consumedAfterSnapshot = -1),
            (this.currentCharacterToken = null),
            (this.currentToken = null),
            (this.currentAttr = { name: "", value: "" }),
            (this.preprocessor = new ef(t)),
            (this.currentLocation = this.getCurrentLocation(-1)),
            (this.entityDecoder = new eD(
              eg,
              (e, t) => {
                (this.preprocessor.pos = this.entityStartPos + t - 1),
                  this._flushCodePointConsumedAsCharacterReference(e);
              },
              t.onParseError
                ? {
                    missingSemicolonAfterCharacterReference: () => {
                      this._err(A.missingSemicolonAfterCharacterReference, 1);
                    },
                    absenceOfDigitsInNumericCharacterReference: (e) => {
                      this._err(
                        A.absenceOfDigitsInNumericCharacterReference,
                        this.entityStartPos - this.preprocessor.pos + e
                      );
                    },
                    validateNumericCharacterReference: (e) => {
                      var t;
                      let r =
                        (t = e) === T.NULL
                          ? A.nullCharacterReference
                          : t > 1114111
                          ? A.characterReferenceOutsideUnicodeRange
                          : ep(t)
                          ? A.surrogateCharacterReference
                          : eh(t)
                          ? A.noncharacterCharacterReference
                          : ed(t) || t === T.CARRIAGE_RETURN
                          ? A.controlCharacterReference
                          : null;
                      r && this._err(r, 1);
                    },
                  }
                : void 0
            ));
        }
        _err(e, t = 0) {
          var r, n;
          null === (n = (r = this.handler).onParseError) ||
            void 0 === n ||
            n.call(r, this.preprocessor.getError(e, t));
        }
        getCurrentLocation(e) {
          return this.options.sourceCodeLocationInfo
            ? {
                startLine: this.preprocessor.line,
                startCol: this.preprocessor.col - e,
                startOffset: this.preprocessor.offset - e,
                endLine: -1,
                endCol: -1,
                endOffset: -1,
              }
            : null;
        }
        _runParsingLoop() {
          if (!this.inLoop) {
            for (this.inLoop = !0; this.active && !this.paused; ) {
              this.consumedAfterSnapshot = 0;
              let e = this._consume();
              this._ensureHibernation() || this._callState(e);
            }
            this.inLoop = !1;
          }
        }
        pause() {
          this.paused = !0;
        }
        resume(e) {
          if (!this.paused) throw Error("Parser was already resumed");
          (this.paused = !1),
            this.inLoop ||
              (this._runParsingLoop(), this.paused || null == e || e());
        }
        write(e, t, r) {
          (this.active = !0),
            this.preprocessor.write(e, t),
            this._runParsingLoop(),
            this.paused || null == r || r();
        }
        insertHtmlAtCurrentPos(e) {
          (this.active = !0),
            this.preprocessor.insertHtmlAtCurrentPos(e),
            this._runParsingLoop();
        }
        _ensureHibernation() {
          return (
            !!this.preprocessor.endOfChunkHit &&
            (this.preprocessor.retreat(this.consumedAfterSnapshot),
            (this.consumedAfterSnapshot = 0),
            (this.active = !1),
            !0)
          );
        }
        _consume() {
          return this.consumedAfterSnapshot++, this.preprocessor.advance();
        }
        _advanceBy(e) {
          this.consumedAfterSnapshot += e;
          for (let t = 0; t < e; t++) this.preprocessor.advance();
        }
        _consumeSequenceIfMatch(e, t) {
          return (
            !!this.preprocessor.startsWith(e, t) &&
            (this._advanceBy(e.length - 1), !0)
          );
        }
        _createStartTagToken() {
          this.currentToken = {
            type: b.START_TAG,
            tagName: "",
            tagID: O.UNKNOWN,
            selfClosing: !1,
            ackSelfClosing: !1,
            attrs: [],
            location: this.getCurrentLocation(1),
          };
        }
        _createEndTagToken() {
          this.currentToken = {
            type: b.END_TAG,
            tagName: "",
            tagID: O.UNKNOWN,
            selfClosing: !1,
            ackSelfClosing: !1,
            attrs: [],
            location: this.getCurrentLocation(2),
          };
        }
        _createCommentToken(e) {
          this.currentToken = {
            type: b.COMMENT,
            data: "",
            location: this.getCurrentLocation(e),
          };
        }
        _createDoctypeToken(e) {
          this.currentToken = {
            type: b.DOCTYPE,
            name: e,
            forceQuirks: !1,
            publicId: null,
            systemId: null,
            location: this.currentLocation,
          };
        }
        _createCharacterToken(e, t) {
          this.currentCharacterToken = {
            type: e,
            chars: t,
            location: this.currentLocation,
          };
        }
        _createAttr(e) {
          (this.currentAttr = { name: e, value: "" }),
            (this.currentLocation = this.getCurrentLocation(0));
        }
        _leaveAttrName() {
          var e, t;
          let r = this.currentToken;
          null === em(r, this.currentAttr.name)
            ? (r.attrs.push(this.currentAttr),
              r.location &&
                this.currentLocation &&
                (((null !== (e = (t = r.location).attrs) && void 0 !== e
                  ? e
                  : (t.attrs = Object.create(null)))[this.currentAttr.name] =
                  this.currentLocation),
                this._leaveAttrValue()))
            : this._err(A.duplicateAttribute);
        }
        _leaveAttrValue() {
          this.currentLocation &&
            ((this.currentLocation.endLine = this.preprocessor.line),
            (this.currentLocation.endCol = this.preprocessor.col),
            (this.currentLocation.endOffset = this.preprocessor.offset));
        }
        prepareToken(e) {
          this._emitCurrentCharacterToken(e.location),
            (this.currentToken = null),
            e.location &&
              ((e.location.endLine = this.preprocessor.line),
              (e.location.endCol = this.preprocessor.col + 1),
              (e.location.endOffset = this.preprocessor.offset + 1)),
            (this.currentLocation = this.getCurrentLocation(-1));
        }
        emitCurrentTagToken() {
          let e = this.currentToken;
          this.prepareToken(e),
            (e.tagID = eS(e.tagName)),
            e.type === b.START_TAG
              ? ((this.lastStartTagName = e.tagName),
                this.handler.onStartTag(e))
              : (e.attrs.length > 0 && this._err(A.endTagWithAttributes),
                e.selfClosing && this._err(A.endTagWithTrailingSolidus),
                this.handler.onEndTag(e)),
            this.preprocessor.dropParsedChunk();
        }
        emitCurrentComment(e) {
          this.prepareToken(e),
            this.handler.onComment(e),
            this.preprocessor.dropParsedChunk();
        }
        emitCurrentDoctype(e) {
          this.prepareToken(e),
            this.handler.onDoctype(e),
            this.preprocessor.dropParsedChunk();
        }
        _emitCurrentCharacterToken(e) {
          if (this.currentCharacterToken) {
            switch (
              (e &&
                this.currentCharacterToken.location &&
                ((this.currentCharacterToken.location.endLine = e.startLine),
                (this.currentCharacterToken.location.endCol = e.startCol),
                (this.currentCharacterToken.location.endOffset =
                  e.startOffset)),
              this.currentCharacterToken.type)
            ) {
              case b.CHARACTER:
                this.handler.onCharacter(this.currentCharacterToken);
                break;
              case b.NULL_CHARACTER:
                this.handler.onNullCharacter(this.currentCharacterToken);
                break;
              case b.WHITESPACE_CHARACTER:
                this.handler.onWhitespaceCharacter(this.currentCharacterToken);
            }
            this.currentCharacterToken = null;
          }
        }
        _emitEOFToken() {
          let e = this.getCurrentLocation(0);
          e &&
            ((e.endLine = e.startLine),
            (e.endCol = e.startCol),
            (e.endOffset = e.startOffset)),
            this._emitCurrentCharacterToken(e),
            this.handler.onEof({ type: b.EOF, location: e }),
            (this.active = !1);
        }
        _appendCharToCurrentCharacterToken(e, t) {
          if (this.currentCharacterToken) {
            if (this.currentCharacterToken.type === e) {
              this.currentCharacterToken.chars += t;
              return;
            }
            (this.currentLocation = this.getCurrentLocation(0)),
              this._emitCurrentCharacterToken(this.currentLocation),
              this.preprocessor.dropParsedChunk();
          }
          this._createCharacterToken(e, t);
        }
        _emitCodePoint(e) {
          let t = eL(e)
            ? b.WHITESPACE_CHARACTER
            : e === T.NULL
            ? b.NULL_CHARACTER
            : b.CHARACTER;
          this._appendCharToCurrentCharacterToken(t, String.fromCodePoint(e));
        }
        _emitChars(e) {
          this._appendCharToCurrentCharacterToken(b.CHARACTER, e);
        }
        _startCharacterReference() {
          (this.returnState = this.state),
            (this.state = R.CHARACTER_REFERENCE),
            (this.entityStartPos = this.preprocessor.pos),
            this.entityDecoder.startEntity(
              this._isCharacterReferenceInAttribute() ? C.Attribute : C.Legacy
            );
        }
        _isCharacterReferenceInAttribute() {
          return (
            this.returnState === R.ATTRIBUTE_VALUE_DOUBLE_QUOTED ||
            this.returnState === R.ATTRIBUTE_VALUE_SINGLE_QUOTED ||
            this.returnState === R.ATTRIBUTE_VALUE_UNQUOTED
          );
        }
        _flushCodePointConsumedAsCharacterReference(e) {
          this._isCharacterReferenceInAttribute()
            ? (this.currentAttr.value += String.fromCodePoint(e))
            : this._emitCodePoint(e);
        }
        _callState(e) {
          switch (this.state) {
            case R.DATA:
              this._stateData(e);
              break;
            case R.RCDATA:
              this._stateRcdata(e);
              break;
            case R.RAWTEXT:
              this._stateRawtext(e);
              break;
            case R.SCRIPT_DATA:
              this._stateScriptData(e);
              break;
            case R.PLAINTEXT:
              this._statePlaintext(e);
              break;
            case R.TAG_OPEN:
              this._stateTagOpen(e);
              break;
            case R.END_TAG_OPEN:
              this._stateEndTagOpen(e);
              break;
            case R.TAG_NAME:
              this._stateTagName(e);
              break;
            case R.RCDATA_LESS_THAN_SIGN:
              this._stateRcdataLessThanSign(e);
              break;
            case R.RCDATA_END_TAG_OPEN:
              this._stateRcdataEndTagOpen(e);
              break;
            case R.RCDATA_END_TAG_NAME:
              this._stateRcdataEndTagName(e);
              break;
            case R.RAWTEXT_LESS_THAN_SIGN:
              this._stateRawtextLessThanSign(e);
              break;
            case R.RAWTEXT_END_TAG_OPEN:
              this._stateRawtextEndTagOpen(e);
              break;
            case R.RAWTEXT_END_TAG_NAME:
              this._stateRawtextEndTagName(e);
              break;
            case R.SCRIPT_DATA_LESS_THAN_SIGN:
              this._stateScriptDataLessThanSign(e);
              break;
            case R.SCRIPT_DATA_END_TAG_OPEN:
              this._stateScriptDataEndTagOpen(e);
              break;
            case R.SCRIPT_DATA_END_TAG_NAME:
              this._stateScriptDataEndTagName(e);
              break;
            case R.SCRIPT_DATA_ESCAPE_START:
              this._stateScriptDataEscapeStart(e);
              break;
            case R.SCRIPT_DATA_ESCAPE_START_DASH:
              this._stateScriptDataEscapeStartDash(e);
              break;
            case R.SCRIPT_DATA_ESCAPED:
              this._stateScriptDataEscaped(e);
              break;
            case R.SCRIPT_DATA_ESCAPED_DASH:
              this._stateScriptDataEscapedDash(e);
              break;
            case R.SCRIPT_DATA_ESCAPED_DASH_DASH:
              this._stateScriptDataEscapedDashDash(e);
              break;
            case R.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN:
              this._stateScriptDataEscapedLessThanSign(e);
              break;
            case R.SCRIPT_DATA_ESCAPED_END_TAG_OPEN:
              this._stateScriptDataEscapedEndTagOpen(e);
              break;
            case R.SCRIPT_DATA_ESCAPED_END_TAG_NAME:
              this._stateScriptDataEscapedEndTagName(e);
              break;
            case R.SCRIPT_DATA_DOUBLE_ESCAPE_START:
              this._stateScriptDataDoubleEscapeStart(e);
              break;
            case R.SCRIPT_DATA_DOUBLE_ESCAPED:
              this._stateScriptDataDoubleEscaped(e);
              break;
            case R.SCRIPT_DATA_DOUBLE_ESCAPED_DASH:
              this._stateScriptDataDoubleEscapedDash(e);
              break;
            case R.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH:
              this._stateScriptDataDoubleEscapedDashDash(e);
              break;
            case R.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN:
              this._stateScriptDataDoubleEscapedLessThanSign(e);
              break;
            case R.SCRIPT_DATA_DOUBLE_ESCAPE_END:
              this._stateScriptDataDoubleEscapeEnd(e);
              break;
            case R.BEFORE_ATTRIBUTE_NAME:
              this._stateBeforeAttributeName(e);
              break;
            case R.ATTRIBUTE_NAME:
              this._stateAttributeName(e);
              break;
            case R.AFTER_ATTRIBUTE_NAME:
              this._stateAfterAttributeName(e);
              break;
            case R.BEFORE_ATTRIBUTE_VALUE:
              this._stateBeforeAttributeValue(e);
              break;
            case R.ATTRIBUTE_VALUE_DOUBLE_QUOTED:
              this._stateAttributeValueDoubleQuoted(e);
              break;
            case R.ATTRIBUTE_VALUE_SINGLE_QUOTED:
              this._stateAttributeValueSingleQuoted(e);
              break;
            case R.ATTRIBUTE_VALUE_UNQUOTED:
              this._stateAttributeValueUnquoted(e);
              break;
            case R.AFTER_ATTRIBUTE_VALUE_QUOTED:
              this._stateAfterAttributeValueQuoted(e);
              break;
            case R.SELF_CLOSING_START_TAG:
              this._stateSelfClosingStartTag(e);
              break;
            case R.BOGUS_COMMENT:
              this._stateBogusComment(e);
              break;
            case R.MARKUP_DECLARATION_OPEN:
              this._stateMarkupDeclarationOpen(e);
              break;
            case R.COMMENT_START:
              this._stateCommentStart(e);
              break;
            case R.COMMENT_START_DASH:
              this._stateCommentStartDash(e);
              break;
            case R.COMMENT:
              this._stateComment(e);
              break;
            case R.COMMENT_LESS_THAN_SIGN:
              this._stateCommentLessThanSign(e);
              break;
            case R.COMMENT_LESS_THAN_SIGN_BANG:
              this._stateCommentLessThanSignBang(e);
              break;
            case R.COMMENT_LESS_THAN_SIGN_BANG_DASH:
              this._stateCommentLessThanSignBangDash(e);
              break;
            case R.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH:
              this._stateCommentLessThanSignBangDashDash(e);
              break;
            case R.COMMENT_END_DASH:
              this._stateCommentEndDash(e);
              break;
            case R.COMMENT_END:
              this._stateCommentEnd(e);
              break;
            case R.COMMENT_END_BANG:
              this._stateCommentEndBang(e);
              break;
            case R.DOCTYPE:
              this._stateDoctype(e);
              break;
            case R.BEFORE_DOCTYPE_NAME:
              this._stateBeforeDoctypeName(e);
              break;
            case R.DOCTYPE_NAME:
              this._stateDoctypeName(e);
              break;
            case R.AFTER_DOCTYPE_NAME:
              this._stateAfterDoctypeName(e);
              break;
            case R.AFTER_DOCTYPE_PUBLIC_KEYWORD:
              this._stateAfterDoctypePublicKeyword(e);
              break;
            case R.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER:
              this._stateBeforeDoctypePublicIdentifier(e);
              break;
            case R.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED:
              this._stateDoctypePublicIdentifierDoubleQuoted(e);
              break;
            case R.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED:
              this._stateDoctypePublicIdentifierSingleQuoted(e);
              break;
            case R.AFTER_DOCTYPE_PUBLIC_IDENTIFIER:
              this._stateAfterDoctypePublicIdentifier(e);
              break;
            case R.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS:
              this._stateBetweenDoctypePublicAndSystemIdentifiers(e);
              break;
            case R.AFTER_DOCTYPE_SYSTEM_KEYWORD:
              this._stateAfterDoctypeSystemKeyword(e);
              break;
            case R.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER:
              this._stateBeforeDoctypeSystemIdentifier(e);
              break;
            case R.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED:
              this._stateDoctypeSystemIdentifierDoubleQuoted(e);
              break;
            case R.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED:
              this._stateDoctypeSystemIdentifierSingleQuoted(e);
              break;
            case R.AFTER_DOCTYPE_SYSTEM_IDENTIFIER:
              this._stateAfterDoctypeSystemIdentifier(e);
              break;
            case R.BOGUS_DOCTYPE:
              this._stateBogusDoctype(e);
              break;
            case R.CDATA_SECTION:
              this._stateCdataSection(e);
              break;
            case R.CDATA_SECTION_BRACKET:
              this._stateCdataSectionBracket(e);
              break;
            case R.CDATA_SECTION_END:
              this._stateCdataSectionEnd(e);
              break;
            case R.CHARACTER_REFERENCE:
              this._stateCharacterReference();
              break;
            case R.AMBIGUOUS_AMPERSAND:
              this._stateAmbiguousAmpersand(e);
              break;
            default:
              throw Error("Unknown state");
          }
        }
        _stateData(e) {
          switch (e) {
            case T.LESS_THAN_SIGN:
              this.state = R.TAG_OPEN;
              break;
            case T.AMPERSAND:
              this._startCharacterReference();
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter), this._emitCodePoint(e);
              break;
            case T.EOF:
              this._emitEOFToken();
              break;
            default:
              this._emitCodePoint(e);
          }
        }
        _stateRcdata(e) {
          switch (e) {
            case T.AMPERSAND:
              this._startCharacterReference();
              break;
            case T.LESS_THAN_SIGN:
              this.state = R.RCDATA_LESS_THAN_SIGN;
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter), this._emitChars("�");
              break;
            case T.EOF:
              this._emitEOFToken();
              break;
            default:
              this._emitCodePoint(e);
          }
        }
        _stateRawtext(e) {
          switch (e) {
            case T.LESS_THAN_SIGN:
              this.state = R.RAWTEXT_LESS_THAN_SIGN;
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter), this._emitChars("�");
              break;
            case T.EOF:
              this._emitEOFToken();
              break;
            default:
              this._emitCodePoint(e);
          }
        }
        _stateScriptData(e) {
          switch (e) {
            case T.LESS_THAN_SIGN:
              this.state = R.SCRIPT_DATA_LESS_THAN_SIGN;
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter), this._emitChars("�");
              break;
            case T.EOF:
              this._emitEOFToken();
              break;
            default:
              this._emitCodePoint(e);
          }
        }
        _statePlaintext(e) {
          switch (e) {
            case T.NULL:
              this._err(A.unexpectedNullCharacter), this._emitChars("�");
              break;
            case T.EOF:
              this._emitEOFToken();
              break;
            default:
              this._emitCodePoint(e);
          }
        }
        _stateTagOpen(e) {
          if (eO(e))
            this._createStartTagToken(),
              (this.state = R.TAG_NAME),
              this._stateTagName(e);
          else
            switch (e) {
              case T.EXCLAMATION_MARK:
                this.state = R.MARKUP_DECLARATION_OPEN;
                break;
              case T.SOLIDUS:
                this.state = R.END_TAG_OPEN;
                break;
              case T.QUESTION_MARK:
                this._err(A.unexpectedQuestionMarkInsteadOfTagName),
                  this._createCommentToken(1),
                  (this.state = R.BOGUS_COMMENT),
                  this._stateBogusComment(e);
                break;
              case T.EOF:
                this._err(A.eofBeforeTagName),
                  this._emitChars("<"),
                  this._emitEOFToken();
                break;
              default:
                this._err(A.invalidFirstCharacterOfTagName),
                  this._emitChars("<"),
                  (this.state = R.DATA),
                  this._stateData(e);
            }
        }
        _stateEndTagOpen(e) {
          if (eO(e))
            this._createEndTagToken(),
              (this.state = R.TAG_NAME),
              this._stateTagName(e);
          else
            switch (e) {
              case T.GREATER_THAN_SIGN:
                this._err(A.missingEndTagName), (this.state = R.DATA);
                break;
              case T.EOF:
                this._err(A.eofBeforeTagName),
                  this._emitChars("</"),
                  this._emitEOFToken();
                break;
              default:
                this._err(A.invalidFirstCharacterOfTagName),
                  this._createCommentToken(2),
                  (this.state = R.BOGUS_COMMENT),
                  this._stateBogusComment(e);
            }
        }
        _stateTagName(e) {
          let t = this.currentToken;
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              this.state = R.BEFORE_ATTRIBUTE_NAME;
              break;
            case T.SOLIDUS:
              this.state = R.SELF_CLOSING_START_TAG;
              break;
            case T.GREATER_THAN_SIGN:
              (this.state = R.DATA), this.emitCurrentTagToken();
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter), (t.tagName += "�");
              break;
            case T.EOF:
              this._err(A.eofInTag), this._emitEOFToken();
              break;
            default:
              t.tagName += String.fromCodePoint(ev(e) ? e + 32 : e);
          }
        }
        _stateRcdataLessThanSign(e) {
          e === T.SOLIDUS
            ? (this.state = R.RCDATA_END_TAG_OPEN)
            : (this._emitChars("<"),
              (this.state = R.RCDATA),
              this._stateRcdata(e));
        }
        _stateRcdataEndTagOpen(e) {
          eO(e)
            ? ((this.state = R.RCDATA_END_TAG_NAME),
              this._stateRcdataEndTagName(e))
            : (this._emitChars("</"),
              (this.state = R.RCDATA),
              this._stateRcdata(e));
        }
        handleSpecialEndTag(e) {
          if (!this.preprocessor.startsWith(this.lastStartTagName, !1))
            return !this._ensureHibernation();
          switch (
            (this._createEndTagToken(),
            (this.currentToken.tagName = this.lastStartTagName),
            this.preprocessor.peek(this.lastStartTagName.length))
          ) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              return (
                this._advanceBy(this.lastStartTagName.length),
                (this.state = R.BEFORE_ATTRIBUTE_NAME),
                !1
              );
            case T.SOLIDUS:
              return (
                this._advanceBy(this.lastStartTagName.length),
                (this.state = R.SELF_CLOSING_START_TAG),
                !1
              );
            case T.GREATER_THAN_SIGN:
              return (
                this._advanceBy(this.lastStartTagName.length),
                this.emitCurrentTagToken(),
                (this.state = R.DATA),
                !1
              );
            default:
              return !this._ensureHibernation();
          }
        }
        _stateRcdataEndTagName(e) {
          this.handleSpecialEndTag(e) &&
            (this._emitChars("</"),
            (this.state = R.RCDATA),
            this._stateRcdata(e));
        }
        _stateRawtextLessThanSign(e) {
          e === T.SOLIDUS
            ? (this.state = R.RAWTEXT_END_TAG_OPEN)
            : (this._emitChars("<"),
              (this.state = R.RAWTEXT),
              this._stateRawtext(e));
        }
        _stateRawtextEndTagOpen(e) {
          eO(e)
            ? ((this.state = R.RAWTEXT_END_TAG_NAME),
              this._stateRawtextEndTagName(e))
            : (this._emitChars("</"),
              (this.state = R.RAWTEXT),
              this._stateRawtext(e));
        }
        _stateRawtextEndTagName(e) {
          this.handleSpecialEndTag(e) &&
            (this._emitChars("</"),
            (this.state = R.RAWTEXT),
            this._stateRawtext(e));
        }
        _stateScriptDataLessThanSign(e) {
          switch (e) {
            case T.SOLIDUS:
              this.state = R.SCRIPT_DATA_END_TAG_OPEN;
              break;
            case T.EXCLAMATION_MARK:
              (this.state = R.SCRIPT_DATA_ESCAPE_START), this._emitChars("<!");
              break;
            default:
              this._emitChars("<"),
                (this.state = R.SCRIPT_DATA),
                this._stateScriptData(e);
          }
        }
        _stateScriptDataEndTagOpen(e) {
          eO(e)
            ? ((this.state = R.SCRIPT_DATA_END_TAG_NAME),
              this._stateScriptDataEndTagName(e))
            : (this._emitChars("</"),
              (this.state = R.SCRIPT_DATA),
              this._stateScriptData(e));
        }
        _stateScriptDataEndTagName(e) {
          this.handleSpecialEndTag(e) &&
            (this._emitChars("</"),
            (this.state = R.SCRIPT_DATA),
            this._stateScriptData(e));
        }
        _stateScriptDataEscapeStart(e) {
          e === T.HYPHEN_MINUS
            ? ((this.state = R.SCRIPT_DATA_ESCAPE_START_DASH),
              this._emitChars("-"))
            : ((this.state = R.SCRIPT_DATA), this._stateScriptData(e));
        }
        _stateScriptDataEscapeStartDash(e) {
          e === T.HYPHEN_MINUS
            ? ((this.state = R.SCRIPT_DATA_ESCAPED_DASH_DASH),
              this._emitChars("-"))
            : ((this.state = R.SCRIPT_DATA), this._stateScriptData(e));
        }
        _stateScriptDataEscaped(e) {
          switch (e) {
            case T.HYPHEN_MINUS:
              (this.state = R.SCRIPT_DATA_ESCAPED_DASH), this._emitChars("-");
              break;
            case T.LESS_THAN_SIGN:
              this.state = R.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter), this._emitChars("�");
              break;
            case T.EOF:
              this._err(A.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
              break;
            default:
              this._emitCodePoint(e);
          }
        }
        _stateScriptDataEscapedDash(e) {
          switch (e) {
            case T.HYPHEN_MINUS:
              (this.state = R.SCRIPT_DATA_ESCAPED_DASH_DASH),
                this._emitChars("-");
              break;
            case T.LESS_THAN_SIGN:
              this.state = R.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter),
                (this.state = R.SCRIPT_DATA_ESCAPED),
                this._emitChars("�");
              break;
            case T.EOF:
              this._err(A.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
              break;
            default:
              (this.state = R.SCRIPT_DATA_ESCAPED), this._emitCodePoint(e);
          }
        }
        _stateScriptDataEscapedDashDash(e) {
          switch (e) {
            case T.HYPHEN_MINUS:
              this._emitChars("-");
              break;
            case T.LESS_THAN_SIGN:
              this.state = R.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
              break;
            case T.GREATER_THAN_SIGN:
              (this.state = R.SCRIPT_DATA), this._emitChars(">");
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter),
                (this.state = R.SCRIPT_DATA_ESCAPED),
                this._emitChars("�");
              break;
            case T.EOF:
              this._err(A.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
              break;
            default:
              (this.state = R.SCRIPT_DATA_ESCAPED), this._emitCodePoint(e);
          }
        }
        _stateScriptDataEscapedLessThanSign(e) {
          e === T.SOLIDUS
            ? (this.state = R.SCRIPT_DATA_ESCAPED_END_TAG_OPEN)
            : eO(e)
            ? (this._emitChars("<"),
              (this.state = R.SCRIPT_DATA_DOUBLE_ESCAPE_START),
              this._stateScriptDataDoubleEscapeStart(e))
            : (this._emitChars("<"),
              (this.state = R.SCRIPT_DATA_ESCAPED),
              this._stateScriptDataEscaped(e));
        }
        _stateScriptDataEscapedEndTagOpen(e) {
          eO(e)
            ? ((this.state = R.SCRIPT_DATA_ESCAPED_END_TAG_NAME),
              this._stateScriptDataEscapedEndTagName(e))
            : (this._emitChars("</"),
              (this.state = R.SCRIPT_DATA_ESCAPED),
              this._stateScriptDataEscaped(e));
        }
        _stateScriptDataEscapedEndTagName(e) {
          this.handleSpecialEndTag(e) &&
            (this._emitChars("</"),
            (this.state = R.SCRIPT_DATA_ESCAPED),
            this._stateScriptDataEscaped(e));
        }
        _stateScriptDataDoubleEscapeStart(e) {
          if (
            this.preprocessor.startsWith(eu.SCRIPT, !1) &&
            ex(this.preprocessor.peek(eu.SCRIPT.length))
          ) {
            this._emitCodePoint(e);
            for (let e = 0; e < eu.SCRIPT.length; e++)
              this._emitCodePoint(this._consume());
            this.state = R.SCRIPT_DATA_DOUBLE_ESCAPED;
          } else
            this._ensureHibernation() ||
              ((this.state = R.SCRIPT_DATA_ESCAPED),
              this._stateScriptDataEscaped(e));
        }
        _stateScriptDataDoubleEscaped(e) {
          switch (e) {
            case T.HYPHEN_MINUS:
              (this.state = R.SCRIPT_DATA_DOUBLE_ESCAPED_DASH),
                this._emitChars("-");
              break;
            case T.LESS_THAN_SIGN:
              (this.state = R.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN),
                this._emitChars("<");
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter), this._emitChars("�");
              break;
            case T.EOF:
              this._err(A.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
              break;
            default:
              this._emitCodePoint(e);
          }
        }
        _stateScriptDataDoubleEscapedDash(e) {
          switch (e) {
            case T.HYPHEN_MINUS:
              (this.state = R.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH),
                this._emitChars("-");
              break;
            case T.LESS_THAN_SIGN:
              (this.state = R.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN),
                this._emitChars("<");
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter),
                (this.state = R.SCRIPT_DATA_DOUBLE_ESCAPED),
                this._emitChars("�");
              break;
            case T.EOF:
              this._err(A.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
              break;
            default:
              (this.state = R.SCRIPT_DATA_DOUBLE_ESCAPED),
                this._emitCodePoint(e);
          }
        }
        _stateScriptDataDoubleEscapedDashDash(e) {
          switch (e) {
            case T.HYPHEN_MINUS:
              this._emitChars("-");
              break;
            case T.LESS_THAN_SIGN:
              (this.state = R.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN),
                this._emitChars("<");
              break;
            case T.GREATER_THAN_SIGN:
              (this.state = R.SCRIPT_DATA), this._emitChars(">");
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter),
                (this.state = R.SCRIPT_DATA_DOUBLE_ESCAPED),
                this._emitChars("�");
              break;
            case T.EOF:
              this._err(A.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
              break;
            default:
              (this.state = R.SCRIPT_DATA_DOUBLE_ESCAPED),
                this._emitCodePoint(e);
          }
        }
        _stateScriptDataDoubleEscapedLessThanSign(e) {
          e === T.SOLIDUS
            ? ((this.state = R.SCRIPT_DATA_DOUBLE_ESCAPE_END),
              this._emitChars("/"))
            : ((this.state = R.SCRIPT_DATA_DOUBLE_ESCAPED),
              this._stateScriptDataDoubleEscaped(e));
        }
        _stateScriptDataDoubleEscapeEnd(e) {
          if (
            this.preprocessor.startsWith(eu.SCRIPT, !1) &&
            ex(this.preprocessor.peek(eu.SCRIPT.length))
          ) {
            this._emitCodePoint(e);
            for (let e = 0; e < eu.SCRIPT.length; e++)
              this._emitCodePoint(this._consume());
            this.state = R.SCRIPT_DATA_ESCAPED;
          } else
            this._ensureHibernation() ||
              ((this.state = R.SCRIPT_DATA_DOUBLE_ESCAPED),
              this._stateScriptDataDoubleEscaped(e));
        }
        _stateBeforeAttributeName(e) {
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              break;
            case T.SOLIDUS:
            case T.GREATER_THAN_SIGN:
            case T.EOF:
              (this.state = R.AFTER_ATTRIBUTE_NAME),
                this._stateAfterAttributeName(e);
              break;
            case T.EQUALS_SIGN:
              this._err(A.unexpectedEqualsSignBeforeAttributeName),
                this._createAttr("="),
                (this.state = R.ATTRIBUTE_NAME);
              break;
            default:
              this._createAttr(""),
                (this.state = R.ATTRIBUTE_NAME),
                this._stateAttributeName(e);
          }
        }
        _stateAttributeName(e) {
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
            case T.SOLIDUS:
            case T.GREATER_THAN_SIGN:
            case T.EOF:
              this._leaveAttrName(),
                (this.state = R.AFTER_ATTRIBUTE_NAME),
                this._stateAfterAttributeName(e);
              break;
            case T.EQUALS_SIGN:
              this._leaveAttrName(), (this.state = R.BEFORE_ATTRIBUTE_VALUE);
              break;
            case T.QUOTATION_MARK:
            case T.APOSTROPHE:
            case T.LESS_THAN_SIGN:
              this._err(A.unexpectedCharacterInAttributeName),
                (this.currentAttr.name += String.fromCodePoint(e));
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter),
                (this.currentAttr.name += "�");
              break;
            default:
              this.currentAttr.name += String.fromCodePoint(ev(e) ? e + 32 : e);
          }
        }
        _stateAfterAttributeName(e) {
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              break;
            case T.SOLIDUS:
              this.state = R.SELF_CLOSING_START_TAG;
              break;
            case T.EQUALS_SIGN:
              this.state = R.BEFORE_ATTRIBUTE_VALUE;
              break;
            case T.GREATER_THAN_SIGN:
              (this.state = R.DATA), this.emitCurrentTagToken();
              break;
            case T.EOF:
              this._err(A.eofInTag), this._emitEOFToken();
              break;
            default:
              this._createAttr(""),
                (this.state = R.ATTRIBUTE_NAME),
                this._stateAttributeName(e);
          }
        }
        _stateBeforeAttributeValue(e) {
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              break;
            case T.QUOTATION_MARK:
              this.state = R.ATTRIBUTE_VALUE_DOUBLE_QUOTED;
              break;
            case T.APOSTROPHE:
              this.state = R.ATTRIBUTE_VALUE_SINGLE_QUOTED;
              break;
            case T.GREATER_THAN_SIGN:
              this._err(A.missingAttributeValue),
                (this.state = R.DATA),
                this.emitCurrentTagToken();
              break;
            default:
              (this.state = R.ATTRIBUTE_VALUE_UNQUOTED),
                this._stateAttributeValueUnquoted(e);
          }
        }
        _stateAttributeValueDoubleQuoted(e) {
          switch (e) {
            case T.QUOTATION_MARK:
              this.state = R.AFTER_ATTRIBUTE_VALUE_QUOTED;
              break;
            case T.AMPERSAND:
              this._startCharacterReference();
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter),
                (this.currentAttr.value += "�");
              break;
            case T.EOF:
              this._err(A.eofInTag), this._emitEOFToken();
              break;
            default:
              this.currentAttr.value += String.fromCodePoint(e);
          }
        }
        _stateAttributeValueSingleQuoted(e) {
          switch (e) {
            case T.APOSTROPHE:
              this.state = R.AFTER_ATTRIBUTE_VALUE_QUOTED;
              break;
            case T.AMPERSAND:
              this._startCharacterReference();
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter),
                (this.currentAttr.value += "�");
              break;
            case T.EOF:
              this._err(A.eofInTag), this._emitEOFToken();
              break;
            default:
              this.currentAttr.value += String.fromCodePoint(e);
          }
        }
        _stateAttributeValueUnquoted(e) {
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              this._leaveAttrValue(), (this.state = R.BEFORE_ATTRIBUTE_NAME);
              break;
            case T.AMPERSAND:
              this._startCharacterReference();
              break;
            case T.GREATER_THAN_SIGN:
              this._leaveAttrValue(),
                (this.state = R.DATA),
                this.emitCurrentTagToken();
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter),
                (this.currentAttr.value += "�");
              break;
            case T.QUOTATION_MARK:
            case T.APOSTROPHE:
            case T.LESS_THAN_SIGN:
            case T.EQUALS_SIGN:
            case T.GRAVE_ACCENT:
              this._err(A.unexpectedCharacterInUnquotedAttributeValue),
                (this.currentAttr.value += String.fromCodePoint(e));
              break;
            case T.EOF:
              this._err(A.eofInTag), this._emitEOFToken();
              break;
            default:
              this.currentAttr.value += String.fromCodePoint(e);
          }
        }
        _stateAfterAttributeValueQuoted(e) {
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              this._leaveAttrValue(), (this.state = R.BEFORE_ATTRIBUTE_NAME);
              break;
            case T.SOLIDUS:
              this._leaveAttrValue(), (this.state = R.SELF_CLOSING_START_TAG);
              break;
            case T.GREATER_THAN_SIGN:
              this._leaveAttrValue(),
                (this.state = R.DATA),
                this.emitCurrentTagToken();
              break;
            case T.EOF:
              this._err(A.eofInTag), this._emitEOFToken();
              break;
            default:
              this._err(A.missingWhitespaceBetweenAttributes),
                (this.state = R.BEFORE_ATTRIBUTE_NAME),
                this._stateBeforeAttributeName(e);
          }
        }
        _stateSelfClosingStartTag(e) {
          switch (e) {
            case T.GREATER_THAN_SIGN:
              (this.currentToken.selfClosing = !0),
                (this.state = R.DATA),
                this.emitCurrentTagToken();
              break;
            case T.EOF:
              this._err(A.eofInTag), this._emitEOFToken();
              break;
            default:
              this._err(A.unexpectedSolidusInTag),
                (this.state = R.BEFORE_ATTRIBUTE_NAME),
                this._stateBeforeAttributeName(e);
          }
        }
        _stateBogusComment(e) {
          let t = this.currentToken;
          switch (e) {
            case T.GREATER_THAN_SIGN:
              (this.state = R.DATA), this.emitCurrentComment(t);
              break;
            case T.EOF:
              this.emitCurrentComment(t), this._emitEOFToken();
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter), (t.data += "�");
              break;
            default:
              t.data += String.fromCodePoint(e);
          }
        }
        _stateMarkupDeclarationOpen(e) {
          this._consumeSequenceIfMatch(eu.DASH_DASH, !0)
            ? (this._createCommentToken(eu.DASH_DASH.length + 1),
              (this.state = R.COMMENT_START))
            : this._consumeSequenceIfMatch(eu.DOCTYPE, !1)
            ? ((this.currentLocation = this.getCurrentLocation(
                eu.DOCTYPE.length + 1
              )),
              (this.state = R.DOCTYPE))
            : this._consumeSequenceIfMatch(eu.CDATA_START, !0)
            ? this.inForeignNode
              ? (this.state = R.CDATA_SECTION)
              : (this._err(A.cdataInHtmlContent),
                this._createCommentToken(eu.CDATA_START.length + 1),
                (this.currentToken.data = "[CDATA["),
                (this.state = R.BOGUS_COMMENT))
            : this._ensureHibernation() ||
              (this._err(A.incorrectlyOpenedComment),
              this._createCommentToken(2),
              (this.state = R.BOGUS_COMMENT),
              this._stateBogusComment(e));
        }
        _stateCommentStart(e) {
          switch (e) {
            case T.HYPHEN_MINUS:
              this.state = R.COMMENT_START_DASH;
              break;
            case T.GREATER_THAN_SIGN: {
              this._err(A.abruptClosingOfEmptyComment), (this.state = R.DATA);
              let e = this.currentToken;
              this.emitCurrentComment(e);
              break;
            }
            default:
              (this.state = R.COMMENT), this._stateComment(e);
          }
        }
        _stateCommentStartDash(e) {
          let t = this.currentToken;
          switch (e) {
            case T.HYPHEN_MINUS:
              this.state = R.COMMENT_END;
              break;
            case T.GREATER_THAN_SIGN:
              this._err(A.abruptClosingOfEmptyComment),
                (this.state = R.DATA),
                this.emitCurrentComment(t);
              break;
            case T.EOF:
              this._err(A.eofInComment),
                this.emitCurrentComment(t),
                this._emitEOFToken();
              break;
            default:
              (t.data += "-"), (this.state = R.COMMENT), this._stateComment(e);
          }
        }
        _stateComment(e) {
          let t = this.currentToken;
          switch (e) {
            case T.HYPHEN_MINUS:
              this.state = R.COMMENT_END_DASH;
              break;
            case T.LESS_THAN_SIGN:
              (t.data += "<"), (this.state = R.COMMENT_LESS_THAN_SIGN);
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter), (t.data += "�");
              break;
            case T.EOF:
              this._err(A.eofInComment),
                this.emitCurrentComment(t),
                this._emitEOFToken();
              break;
            default:
              t.data += String.fromCodePoint(e);
          }
        }
        _stateCommentLessThanSign(e) {
          let t = this.currentToken;
          switch (e) {
            case T.EXCLAMATION_MARK:
              (t.data += "!"), (this.state = R.COMMENT_LESS_THAN_SIGN_BANG);
              break;
            case T.LESS_THAN_SIGN:
              t.data += "<";
              break;
            default:
              (this.state = R.COMMENT), this._stateComment(e);
          }
        }
        _stateCommentLessThanSignBang(e) {
          e === T.HYPHEN_MINUS
            ? (this.state = R.COMMENT_LESS_THAN_SIGN_BANG_DASH)
            : ((this.state = R.COMMENT), this._stateComment(e));
        }
        _stateCommentLessThanSignBangDash(e) {
          e === T.HYPHEN_MINUS
            ? (this.state = R.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH)
            : ((this.state = R.COMMENT_END_DASH), this._stateCommentEndDash(e));
        }
        _stateCommentLessThanSignBangDashDash(e) {
          e !== T.GREATER_THAN_SIGN &&
            e !== T.EOF &&
            this._err(A.nestedComment),
            (this.state = R.COMMENT_END),
            this._stateCommentEnd(e);
        }
        _stateCommentEndDash(e) {
          let t = this.currentToken;
          switch (e) {
            case T.HYPHEN_MINUS:
              this.state = R.COMMENT_END;
              break;
            case T.EOF:
              this._err(A.eofInComment),
                this.emitCurrentComment(t),
                this._emitEOFToken();
              break;
            default:
              (t.data += "-"), (this.state = R.COMMENT), this._stateComment(e);
          }
        }
        _stateCommentEnd(e) {
          let t = this.currentToken;
          switch (e) {
            case T.GREATER_THAN_SIGN:
              (this.state = R.DATA), this.emitCurrentComment(t);
              break;
            case T.EXCLAMATION_MARK:
              this.state = R.COMMENT_END_BANG;
              break;
            case T.HYPHEN_MINUS:
              t.data += "-";
              break;
            case T.EOF:
              this._err(A.eofInComment),
                this.emitCurrentComment(t),
                this._emitEOFToken();
              break;
            default:
              (t.data += "--"), (this.state = R.COMMENT), this._stateComment(e);
          }
        }
        _stateCommentEndBang(e) {
          let t = this.currentToken;
          switch (e) {
            case T.HYPHEN_MINUS:
              (t.data += "--!"), (this.state = R.COMMENT_END_DASH);
              break;
            case T.GREATER_THAN_SIGN:
              this._err(A.incorrectlyClosedComment),
                (this.state = R.DATA),
                this.emitCurrentComment(t);
              break;
            case T.EOF:
              this._err(A.eofInComment),
                this.emitCurrentComment(t),
                this._emitEOFToken();
              break;
            default:
              (t.data += "--!"),
                (this.state = R.COMMENT),
                this._stateComment(e);
          }
        }
        _stateDoctype(e) {
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              this.state = R.BEFORE_DOCTYPE_NAME;
              break;
            case T.GREATER_THAN_SIGN:
              (this.state = R.BEFORE_DOCTYPE_NAME),
                this._stateBeforeDoctypeName(e);
              break;
            case T.EOF: {
              this._err(A.eofInDoctype), this._createDoctypeToken(null);
              let e = this.currentToken;
              (e.forceQuirks = !0),
                this.emitCurrentDoctype(e),
                this._emitEOFToken();
              break;
            }
            default:
              this._err(A.missingWhitespaceBeforeDoctypeName),
                (this.state = R.BEFORE_DOCTYPE_NAME),
                this._stateBeforeDoctypeName(e);
          }
        }
        _stateBeforeDoctypeName(e) {
          if (ev(e))
            this._createDoctypeToken(String.fromCharCode(e + 32)),
              (this.state = R.DOCTYPE_NAME);
          else
            switch (e) {
              case T.SPACE:
              case T.LINE_FEED:
              case T.TABULATION:
              case T.FORM_FEED:
                break;
              case T.NULL:
                this._err(A.unexpectedNullCharacter),
                  this._createDoctypeToken("�"),
                  (this.state = R.DOCTYPE_NAME);
                break;
              case T.GREATER_THAN_SIGN: {
                this._err(A.missingDoctypeName), this._createDoctypeToken(null);
                let e = this.currentToken;
                (e.forceQuirks = !0),
                  this.emitCurrentDoctype(e),
                  (this.state = R.DATA);
                break;
              }
              case T.EOF: {
                this._err(A.eofInDoctype), this._createDoctypeToken(null);
                let e = this.currentToken;
                (e.forceQuirks = !0),
                  this.emitCurrentDoctype(e),
                  this._emitEOFToken();
                break;
              }
              default:
                this._createDoctypeToken(String.fromCodePoint(e)),
                  (this.state = R.DOCTYPE_NAME);
            }
        }
        _stateDoctypeName(e) {
          let t = this.currentToken;
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              this.state = R.AFTER_DOCTYPE_NAME;
              break;
            case T.GREATER_THAN_SIGN:
              (this.state = R.DATA), this.emitCurrentDoctype(t);
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter), (t.name += "�");
              break;
            case T.EOF:
              this._err(A.eofInDoctype),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                this._emitEOFToken();
              break;
            default:
              t.name += String.fromCodePoint(ev(e) ? e + 32 : e);
          }
        }
        _stateAfterDoctypeName(e) {
          let t = this.currentToken;
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              break;
            case T.GREATER_THAN_SIGN:
              (this.state = R.DATA), this.emitCurrentDoctype(t);
              break;
            case T.EOF:
              this._err(A.eofInDoctype),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                this._emitEOFToken();
              break;
            default:
              this._consumeSequenceIfMatch(eu.PUBLIC, !1)
                ? (this.state = R.AFTER_DOCTYPE_PUBLIC_KEYWORD)
                : this._consumeSequenceIfMatch(eu.SYSTEM, !1)
                ? (this.state = R.AFTER_DOCTYPE_SYSTEM_KEYWORD)
                : this._ensureHibernation() ||
                  (this._err(A.invalidCharacterSequenceAfterDoctypeName),
                  (t.forceQuirks = !0),
                  (this.state = R.BOGUS_DOCTYPE),
                  this._stateBogusDoctype(e));
          }
        }
        _stateAfterDoctypePublicKeyword(e) {
          let t = this.currentToken;
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              this.state = R.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER;
              break;
            case T.QUOTATION_MARK:
              this._err(A.missingWhitespaceAfterDoctypePublicKeyword),
                (t.publicId = ""),
                (this.state = R.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED);
              break;
            case T.APOSTROPHE:
              this._err(A.missingWhitespaceAfterDoctypePublicKeyword),
                (t.publicId = ""),
                (this.state = R.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED);
              break;
            case T.GREATER_THAN_SIGN:
              this._err(A.missingDoctypePublicIdentifier),
                (t.forceQuirks = !0),
                (this.state = R.DATA),
                this.emitCurrentDoctype(t);
              break;
            case T.EOF:
              this._err(A.eofInDoctype),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                this._emitEOFToken();
              break;
            default:
              this._err(A.missingQuoteBeforeDoctypePublicIdentifier),
                (t.forceQuirks = !0),
                (this.state = R.BOGUS_DOCTYPE),
                this._stateBogusDoctype(e);
          }
        }
        _stateBeforeDoctypePublicIdentifier(e) {
          let t = this.currentToken;
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              break;
            case T.QUOTATION_MARK:
              (t.publicId = ""),
                (this.state = R.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED);
              break;
            case T.APOSTROPHE:
              (t.publicId = ""),
                (this.state = R.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED);
              break;
            case T.GREATER_THAN_SIGN:
              this._err(A.missingDoctypePublicIdentifier),
                (t.forceQuirks = !0),
                (this.state = R.DATA),
                this.emitCurrentDoctype(t);
              break;
            case T.EOF:
              this._err(A.eofInDoctype),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                this._emitEOFToken();
              break;
            default:
              this._err(A.missingQuoteBeforeDoctypePublicIdentifier),
                (t.forceQuirks = !0),
                (this.state = R.BOGUS_DOCTYPE),
                this._stateBogusDoctype(e);
          }
        }
        _stateDoctypePublicIdentifierDoubleQuoted(e) {
          let t = this.currentToken;
          switch (e) {
            case T.QUOTATION_MARK:
              this.state = R.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter), (t.publicId += "�");
              break;
            case T.GREATER_THAN_SIGN:
              this._err(A.abruptDoctypePublicIdentifier),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                (this.state = R.DATA);
              break;
            case T.EOF:
              this._err(A.eofInDoctype),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                this._emitEOFToken();
              break;
            default:
              t.publicId += String.fromCodePoint(e);
          }
        }
        _stateDoctypePublicIdentifierSingleQuoted(e) {
          let t = this.currentToken;
          switch (e) {
            case T.APOSTROPHE:
              this.state = R.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter), (t.publicId += "�");
              break;
            case T.GREATER_THAN_SIGN:
              this._err(A.abruptDoctypePublicIdentifier),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                (this.state = R.DATA);
              break;
            case T.EOF:
              this._err(A.eofInDoctype),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                this._emitEOFToken();
              break;
            default:
              t.publicId += String.fromCodePoint(e);
          }
        }
        _stateAfterDoctypePublicIdentifier(e) {
          let t = this.currentToken;
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              this.state = R.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS;
              break;
            case T.GREATER_THAN_SIGN:
              (this.state = R.DATA), this.emitCurrentDoctype(t);
              break;
            case T.QUOTATION_MARK:
              this._err(
                A.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers
              ),
                (t.systemId = ""),
                (this.state = R.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED);
              break;
            case T.APOSTROPHE:
              this._err(
                A.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers
              ),
                (t.systemId = ""),
                (this.state = R.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED);
              break;
            case T.EOF:
              this._err(A.eofInDoctype),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                this._emitEOFToken();
              break;
            default:
              this._err(A.missingQuoteBeforeDoctypeSystemIdentifier),
                (t.forceQuirks = !0),
                (this.state = R.BOGUS_DOCTYPE),
                this._stateBogusDoctype(e);
          }
        }
        _stateBetweenDoctypePublicAndSystemIdentifiers(e) {
          let t = this.currentToken;
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              break;
            case T.GREATER_THAN_SIGN:
              this.emitCurrentDoctype(t), (this.state = R.DATA);
              break;
            case T.QUOTATION_MARK:
              (t.systemId = ""),
                (this.state = R.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED);
              break;
            case T.APOSTROPHE:
              (t.systemId = ""),
                (this.state = R.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED);
              break;
            case T.EOF:
              this._err(A.eofInDoctype),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                this._emitEOFToken();
              break;
            default:
              this._err(A.missingQuoteBeforeDoctypeSystemIdentifier),
                (t.forceQuirks = !0),
                (this.state = R.BOGUS_DOCTYPE),
                this._stateBogusDoctype(e);
          }
        }
        _stateAfterDoctypeSystemKeyword(e) {
          let t = this.currentToken;
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              this.state = R.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER;
              break;
            case T.QUOTATION_MARK:
              this._err(A.missingWhitespaceAfterDoctypeSystemKeyword),
                (t.systemId = ""),
                (this.state = R.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED);
              break;
            case T.APOSTROPHE:
              this._err(A.missingWhitespaceAfterDoctypeSystemKeyword),
                (t.systemId = ""),
                (this.state = R.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED);
              break;
            case T.GREATER_THAN_SIGN:
              this._err(A.missingDoctypeSystemIdentifier),
                (t.forceQuirks = !0),
                (this.state = R.DATA),
                this.emitCurrentDoctype(t);
              break;
            case T.EOF:
              this._err(A.eofInDoctype),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                this._emitEOFToken();
              break;
            default:
              this._err(A.missingQuoteBeforeDoctypeSystemIdentifier),
                (t.forceQuirks = !0),
                (this.state = R.BOGUS_DOCTYPE),
                this._stateBogusDoctype(e);
          }
        }
        _stateBeforeDoctypeSystemIdentifier(e) {
          let t = this.currentToken;
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              break;
            case T.QUOTATION_MARK:
              (t.systemId = ""),
                (this.state = R.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED);
              break;
            case T.APOSTROPHE:
              (t.systemId = ""),
                (this.state = R.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED);
              break;
            case T.GREATER_THAN_SIGN:
              this._err(A.missingDoctypeSystemIdentifier),
                (t.forceQuirks = !0),
                (this.state = R.DATA),
                this.emitCurrentDoctype(t);
              break;
            case T.EOF:
              this._err(A.eofInDoctype),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                this._emitEOFToken();
              break;
            default:
              this._err(A.missingQuoteBeforeDoctypeSystemIdentifier),
                (t.forceQuirks = !0),
                (this.state = R.BOGUS_DOCTYPE),
                this._stateBogusDoctype(e);
          }
        }
        _stateDoctypeSystemIdentifierDoubleQuoted(e) {
          let t = this.currentToken;
          switch (e) {
            case T.QUOTATION_MARK:
              this.state = R.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter), (t.systemId += "�");
              break;
            case T.GREATER_THAN_SIGN:
              this._err(A.abruptDoctypeSystemIdentifier),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                (this.state = R.DATA);
              break;
            case T.EOF:
              this._err(A.eofInDoctype),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                this._emitEOFToken();
              break;
            default:
              t.systemId += String.fromCodePoint(e);
          }
        }
        _stateDoctypeSystemIdentifierSingleQuoted(e) {
          let t = this.currentToken;
          switch (e) {
            case T.APOSTROPHE:
              this.state = R.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter), (t.systemId += "�");
              break;
            case T.GREATER_THAN_SIGN:
              this._err(A.abruptDoctypeSystemIdentifier),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                (this.state = R.DATA);
              break;
            case T.EOF:
              this._err(A.eofInDoctype),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                this._emitEOFToken();
              break;
            default:
              t.systemId += String.fromCodePoint(e);
          }
        }
        _stateAfterDoctypeSystemIdentifier(e) {
          let t = this.currentToken;
          switch (e) {
            case T.SPACE:
            case T.LINE_FEED:
            case T.TABULATION:
            case T.FORM_FEED:
              break;
            case T.GREATER_THAN_SIGN:
              this.emitCurrentDoctype(t), (this.state = R.DATA);
              break;
            case T.EOF:
              this._err(A.eofInDoctype),
                (t.forceQuirks = !0),
                this.emitCurrentDoctype(t),
                this._emitEOFToken();
              break;
            default:
              this._err(A.unexpectedCharacterAfterDoctypeSystemIdentifier),
                (this.state = R.BOGUS_DOCTYPE),
                this._stateBogusDoctype(e);
          }
        }
        _stateBogusDoctype(e) {
          let t = this.currentToken;
          switch (e) {
            case T.GREATER_THAN_SIGN:
              this.emitCurrentDoctype(t), (this.state = R.DATA);
              break;
            case T.NULL:
              this._err(A.unexpectedNullCharacter);
              break;
            case T.EOF:
              this.emitCurrentDoctype(t), this._emitEOFToken();
          }
        }
        _stateCdataSection(e) {
          switch (e) {
            case T.RIGHT_SQUARE_BRACKET:
              this.state = R.CDATA_SECTION_BRACKET;
              break;
            case T.EOF:
              this._err(A.eofInCdata), this._emitEOFToken();
              break;
            default:
              this._emitCodePoint(e);
          }
        }
        _stateCdataSectionBracket(e) {
          e === T.RIGHT_SQUARE_BRACKET
            ? (this.state = R.CDATA_SECTION_END)
            : (this._emitChars("]"),
              (this.state = R.CDATA_SECTION),
              this._stateCdataSection(e));
        }
        _stateCdataSectionEnd(e) {
          switch (e) {
            case T.GREATER_THAN_SIGN:
              this.state = R.DATA;
              break;
            case T.RIGHT_SQUARE_BRACKET:
              this._emitChars("]");
              break;
            default:
              this._emitChars("]]"),
                (this.state = R.CDATA_SECTION),
                this._stateCdataSection(e);
          }
        }
        _stateCharacterReference() {
          let e = this.entityDecoder.write(
            this.preprocessor.html,
            this.preprocessor.pos
          );
          if (e < 0) {
            if (this.preprocessor.lastChunkWritten)
              e = this.entityDecoder.end();
            else {
              (this.active = !1),
                (this.preprocessor.pos = this.preprocessor.html.length - 1),
                (this.consumedAfterSnapshot = 0),
                (this.preprocessor.endOfChunkHit = !0);
              return;
            }
          }
          0 === e
            ? ((this.preprocessor.pos = this.entityStartPos),
              this._flushCodePointConsumedAsCharacterReference(T.AMPERSAND),
              (this.state =
                !this._isCharacterReferenceInAttribute() &&
                eR(this.preprocessor.peek(1))
                  ? R.AMBIGUOUS_AMPERSAND
                  : this.returnState))
            : (this.state = this.returnState);
        }
        _stateAmbiguousAmpersand(e) {
          eR(e)
            ? this._flushCodePointConsumedAsCharacterReference(e)
            : (e === T.SEMICOLON && this._err(A.unknownNamedCharacterReference),
              (this.state = this.returnState),
              this._callState(e));
        }
      }
      let eP = new Set([
          O.DD,
          O.DT,
          O.LI,
          O.OPTGROUP,
          O.OPTION,
          O.P,
          O.RB,
          O.RP,
          O.RT,
          O.RTC,
        ]),
        eM = new Set([
          ...eP,
          O.CAPTION,
          O.COLGROUP,
          O.TBODY,
          O.TD,
          O.TFOOT,
          O.TH,
          O.THEAD,
          O.TR,
        ]),
        eB = new Set([
          O.APPLET,
          O.CAPTION,
          O.HTML,
          O.MARQUEE,
          O.OBJECT,
          O.TABLE,
          O.TD,
          O.TEMPLATE,
          O.TH,
        ]),
        eF = new Set([...eB, O.OL, O.UL]),
        eU = new Set([...eB, O.BUTTON]),
        eH = new Set([O.ANNOTATION_XML, O.MI, O.MN, O.MO, O.MS, O.MTEXT]),
        eq = new Set([O.DESC, O.FOREIGN_OBJECT, O.TITLE]),
        eG = new Set([O.TR, O.TEMPLATE, O.HTML]),
        eY = new Set([O.TBODY, O.TFOOT, O.THEAD, O.TEMPLATE, O.HTML]),
        eV = new Set([O.TABLE, O.TEMPLATE, O.HTML]),
        ez = new Set([O.TD, O.TH]);
      class ej {
        get currentTmplContentOrNode() {
          return this._isInTemplate()
            ? this.treeAdapter.getTemplateContent(this.current)
            : this.current;
        }
        constructor(e, t, r) {
          (this.treeAdapter = t),
            (this.handler = r),
            (this.items = []),
            (this.tagIDs = []),
            (this.stackTop = -1),
            (this.tmplCount = 0),
            (this.currentTagId = O.UNKNOWN),
            (this.current = e);
        }
        _indexOf(e) {
          return this.items.lastIndexOf(e, this.stackTop);
        }
        _isInTemplate() {
          return (
            this.currentTagId === O.TEMPLATE &&
            this.treeAdapter.getNamespaceURI(this.current) === k.HTML
          );
        }
        _updateCurrentElement() {
          (this.current = this.items[this.stackTop]),
            (this.currentTagId = this.tagIDs[this.stackTop]);
        }
        push(e, t) {
          this.stackTop++,
            (this.items[this.stackTop] = e),
            (this.current = e),
            (this.tagIDs[this.stackTop] = t),
            (this.currentTagId = t),
            this._isInTemplate() && this.tmplCount++,
            this.handler.onItemPush(e, t, !0);
        }
        pop() {
          let e = this.current;
          this.tmplCount > 0 && this._isInTemplate() && this.tmplCount--,
            this.stackTop--,
            this._updateCurrentElement(),
            this.handler.onItemPop(e, !0);
        }
        replace(e, t) {
          let r = this._indexOf(e);
          (this.items[r] = t), r === this.stackTop && (this.current = t);
        }
        insertAfter(e, t, r) {
          let n = this._indexOf(e) + 1;
          this.items.splice(n, 0, t),
            this.tagIDs.splice(n, 0, r),
            this.stackTop++,
            n === this.stackTop && this._updateCurrentElement(),
            this.handler.onItemPush(
              this.current,
              this.currentTagId,
              n === this.stackTop
            );
        }
        popUntilTagNamePopped(e) {
          let t = this.stackTop + 1;
          do t = this.tagIDs.lastIndexOf(e, t - 1);
          while (
            t > 0 &&
            this.treeAdapter.getNamespaceURI(this.items[t]) !== k.HTML
          );
          this.shortenToLength(t < 0 ? 0 : t);
        }
        shortenToLength(e) {
          for (; this.stackTop >= e; ) {
            let t = this.current;
            this.tmplCount > 0 && this._isInTemplate() && (this.tmplCount -= 1),
              this.stackTop--,
              this._updateCurrentElement(),
              this.handler.onItemPop(t, this.stackTop < e);
          }
        }
        popUntilElementPopped(e) {
          let t = this._indexOf(e);
          this.shortenToLength(t < 0 ? 0 : t);
        }
        popUntilPopped(e, t) {
          let r = this._indexOfTagNames(e, t);
          this.shortenToLength(r < 0 ? 0 : r);
        }
        popUntilNumberedHeaderPopped() {
          this.popUntilPopped(eN, k.HTML);
        }
        popUntilTableCellPopped() {
          this.popUntilPopped(ez, k.HTML);
        }
        popAllUpToHtmlElement() {
          (this.tmplCount = 0), this.shortenToLength(1);
        }
        _indexOfTagNames(e, t) {
          for (let r = this.stackTop; r >= 0; r--)
            if (
              e.has(this.tagIDs[r]) &&
              this.treeAdapter.getNamespaceURI(this.items[r]) === t
            )
              return r;
          return -1;
        }
        clearBackTo(e, t) {
          let r = this._indexOfTagNames(e, t);
          this.shortenToLength(r + 1);
        }
        clearBackToTableContext() {
          this.clearBackTo(eV, k.HTML);
        }
        clearBackToTableBodyContext() {
          this.clearBackTo(eY, k.HTML);
        }
        clearBackToTableRowContext() {
          this.clearBackTo(eG, k.HTML);
        }
        remove(e) {
          let t = this._indexOf(e);
          t >= 0 &&
            (t === this.stackTop
              ? this.pop()
              : (this.items.splice(t, 1),
                this.tagIDs.splice(t, 1),
                this.stackTop--,
                this._updateCurrentElement(),
                this.handler.onItemPop(e, !1)));
        }
        tryPeekProperlyNestedBodyElement() {
          return this.stackTop >= 1 && this.tagIDs[1] === O.BODY
            ? this.items[1]
            : null;
        }
        contains(e) {
          return this._indexOf(e) > -1;
        }
        getCommonAncestor(e) {
          let t = this._indexOf(e) - 1;
          return t >= 0 ? this.items[t] : null;
        }
        isRootHtmlElementCurrent() {
          return 0 === this.stackTop && this.tagIDs[0] === O.HTML;
        }
        hasInDynamicScope(e, t) {
          for (let r = this.stackTop; r >= 0; r--) {
            let n = this.tagIDs[r];
            switch (this.treeAdapter.getNamespaceURI(this.items[r])) {
              case k.HTML:
                if (n === e) return !0;
                if (t.has(n)) return !1;
                break;
              case k.SVG:
                if (eq.has(n)) return !1;
                break;
              case k.MATHML:
                if (eH.has(n)) return !1;
            }
          }
          return !0;
        }
        hasInScope(e) {
          return this.hasInDynamicScope(e, eB);
        }
        hasInListItemScope(e) {
          return this.hasInDynamicScope(e, eF);
        }
        hasInButtonScope(e) {
          return this.hasInDynamicScope(e, eU);
        }
        hasNumberedHeaderInScope() {
          for (let e = this.stackTop; e >= 0; e--) {
            let t = this.tagIDs[e];
            switch (this.treeAdapter.getNamespaceURI(this.items[e])) {
              case k.HTML:
                if (eN.has(t)) return !0;
                if (eB.has(t)) return !1;
                break;
              case k.SVG:
                if (eq.has(t)) return !1;
                break;
              case k.MATHML:
                if (eH.has(t)) return !1;
            }
          }
          return !0;
        }
        hasInTableScope(e) {
          for (let t = this.stackTop; t >= 0; t--)
            if (this.treeAdapter.getNamespaceURI(this.items[t]) === k.HTML)
              switch (this.tagIDs[t]) {
                case e:
                  return !0;
                case O.TABLE:
                case O.HTML:
                  return !1;
              }
          return !0;
        }
        hasTableBodyContextInTableScope() {
          for (let e = this.stackTop; e >= 0; e--)
            if (this.treeAdapter.getNamespaceURI(this.items[e]) === k.HTML)
              switch (this.tagIDs[e]) {
                case O.TBODY:
                case O.THEAD:
                case O.TFOOT:
                  return !0;
                case O.TABLE:
                case O.HTML:
                  return !1;
              }
          return !0;
        }
        hasInSelectScope(e) {
          for (let t = this.stackTop; t >= 0; t--)
            if (this.treeAdapter.getNamespaceURI(this.items[t]) === k.HTML)
              switch (this.tagIDs[t]) {
                case e:
                  return !0;
                case O.OPTION:
                case O.OPTGROUP:
                  break;
                default:
                  return !1;
              }
          return !0;
        }
        generateImpliedEndTags() {
          for (; eP.has(this.currentTagId); ) this.pop();
        }
        generateImpliedEndTagsThoroughly() {
          for (; eM.has(this.currentTagId); ) this.pop();
        }
        generateImpliedEndTagsWithExclusion(e) {
          for (; this.currentTagId !== e && eM.has(this.currentTagId); )
            this.pop();
        }
      }
      ((g = L || (L = {}))[(g.Marker = 0)] = "Marker"),
        (g[(g.Element = 1)] = "Element");
      let eW = { type: L.Marker };
      class eQ {
        constructor(e) {
          (this.treeAdapter = e), (this.entries = []), (this.bookmark = null);
        }
        _getNoahArkConditionCandidates(e, t) {
          let r = [],
            n = t.length,
            a = this.treeAdapter.getTagName(e),
            i = this.treeAdapter.getNamespaceURI(e);
          for (let e = 0; e < this.entries.length; e++) {
            let t = this.entries[e];
            if (t.type === L.Marker) break;
            let { element: o } = t;
            if (
              this.treeAdapter.getTagName(o) === a &&
              this.treeAdapter.getNamespaceURI(o) === i
            ) {
              let t = this.treeAdapter.getAttrList(o);
              t.length === n && r.push({ idx: e, attrs: t });
            }
          }
          return r;
        }
        _ensureNoahArkCondition(e) {
          if (this.entries.length < 3) return;
          let t = this.treeAdapter.getAttrList(e),
            r = this._getNoahArkConditionCandidates(e, t);
          if (r.length < 3) return;
          let n = new Map(t.map((e) => [e.name, e.value])),
            a = 0;
          for (let e = 0; e < r.length; e++) {
            let t = r[e];
            t.attrs.every((e) => n.get(e.name) === e.value) &&
              (a += 1) >= 3 &&
              this.entries.splice(t.idx, 1);
          }
        }
        insertMarker() {
          this.entries.unshift(eW);
        }
        pushElement(e, t) {
          this._ensureNoahArkCondition(e),
            this.entries.unshift({ type: L.Element, element: e, token: t });
        }
        insertElementAfterBookmark(e, t) {
          let r = this.entries.indexOf(this.bookmark);
          this.entries.splice(r, 0, { type: L.Element, element: e, token: t });
        }
        removeEntry(e) {
          let t = this.entries.indexOf(e);
          t >= 0 && this.entries.splice(t, 1);
        }
        clearToLastMarker() {
          let e = this.entries.indexOf(eW);
          e >= 0 ? this.entries.splice(0, e + 1) : (this.entries.length = 0);
        }
        getElementEntryInScopeWithTagName(e) {
          let t = this.entries.find(
            (t) =>
              t.type === L.Marker ||
              this.treeAdapter.getTagName(t.element) === e
          );
          return t && t.type === L.Element ? t : null;
        }
        getElementEntry(e) {
          return this.entries.find(
            (t) => t.type === L.Element && t.element === e
          );
        }
      }
      let eK = {
          createDocument: () => ({
            nodeName: "#document",
            mode: I.NO_QUIRKS,
            childNodes: [],
          }),
          createDocumentFragment: () => ({
            nodeName: "#document-fragment",
            childNodes: [],
          }),
          createElement: (e, t, r) => ({
            nodeName: e,
            tagName: e,
            attrs: r,
            namespaceURI: t,
            childNodes: [],
            parentNode: null,
          }),
          createCommentNode: (e) => ({
            nodeName: "#comment",
            data: e,
            parentNode: null,
          }),
          createTextNode: (e) => ({
            nodeName: "#text",
            value: e,
            parentNode: null,
          }),
          appendChild(e, t) {
            e.childNodes.push(t), (t.parentNode = e);
          },
          insertBefore(e, t, r) {
            let n = e.childNodes.indexOf(r);
            e.childNodes.splice(n, 0, t), (t.parentNode = e);
          },
          setTemplateContent(e, t) {
            e.content = t;
          },
          getTemplateContent: (e) => e.content,
          setDocumentType(e, t, r, n) {
            let a = e.childNodes.find((e) => "#documentType" === e.nodeName);
            a
              ? ((a.name = t), (a.publicId = r), (a.systemId = n))
              : eK.appendChild(e, {
                  nodeName: "#documentType",
                  name: t,
                  publicId: r,
                  systemId: n,
                  parentNode: null,
                });
          },
          setDocumentMode(e, t) {
            e.mode = t;
          },
          getDocumentMode: (e) => e.mode,
          detachNode(e) {
            if (e.parentNode) {
              let t = e.parentNode.childNodes.indexOf(e);
              e.parentNode.childNodes.splice(t, 1), (e.parentNode = null);
            }
          },
          insertText(e, t) {
            if (e.childNodes.length > 0) {
              let r = e.childNodes[e.childNodes.length - 1];
              if (eK.isTextNode(r)) {
                r.value += t;
                return;
              }
            }
            eK.appendChild(e, eK.createTextNode(t));
          },
          insertTextBefore(e, t, r) {
            let n = e.childNodes[e.childNodes.indexOf(r) - 1];
            n && eK.isTextNode(n)
              ? (n.value += t)
              : eK.insertBefore(e, eK.createTextNode(t), r);
          },
          adoptAttributes(e, t) {
            let r = new Set(e.attrs.map((e) => e.name));
            for (let n = 0; n < t.length; n++)
              r.has(t[n].name) || e.attrs.push(t[n]);
          },
          getFirstChild: (e) => e.childNodes[0],
          getChildNodes: (e) => e.childNodes,
          getParentNode: (e) => e.parentNode,
          getAttrList: (e) => e.attrs,
          getTagName: (e) => e.tagName,
          getNamespaceURI: (e) => e.namespaceURI,
          getTextNodeContent: (e) => e.value,
          getCommentNodeContent: (e) => e.data,
          getDocumentTypeNodeName: (e) => e.name,
          getDocumentTypeNodePublicId: (e) => e.publicId,
          getDocumentTypeNodeSystemId: (e) => e.systemId,
          isTextNode: (e) => "#text" === e.nodeName,
          isCommentNode: (e) => "#comment" === e.nodeName,
          isDocumentTypeNode: (e) => "#documentType" === e.nodeName,
          isElementNode: (e) =>
            Object.prototype.hasOwnProperty.call(e, "tagName"),
          setNodeSourceCodeLocation(e, t) {
            e.sourceCodeLocation = t;
          },
          getNodeSourceCodeLocation: (e) => e.sourceCodeLocation,
          updateNodeSourceCodeLocation(e, t) {
            e.sourceCodeLocation = { ...e.sourceCodeLocation, ...t };
          },
        },
        eX = "html",
        e$ = [
          "+//silmaril//dtd html pro v0r11 19970101//",
          "-//as//dtd html 3.0 aswedit + extensions//",
          "-//advasoft ltd//dtd html 3.0 aswedit + extensions//",
          "-//ietf//dtd html 2.0 level 1//",
          "-//ietf//dtd html 2.0 level 2//",
          "-//ietf//dtd html 2.0 strict level 1//",
          "-//ietf//dtd html 2.0 strict level 2//",
          "-//ietf//dtd html 2.0 strict//",
          "-//ietf//dtd html 2.0//",
          "-//ietf//dtd html 2.1e//",
          "-//ietf//dtd html 3.0//",
          "-//ietf//dtd html 3.2 final//",
          "-//ietf//dtd html 3.2//",
          "-//ietf//dtd html 3//",
          "-//ietf//dtd html level 0//",
          "-//ietf//dtd html level 1//",
          "-//ietf//dtd html level 2//",
          "-//ietf//dtd html level 3//",
          "-//ietf//dtd html strict level 0//",
          "-//ietf//dtd html strict level 1//",
          "-//ietf//dtd html strict level 2//",
          "-//ietf//dtd html strict level 3//",
          "-//ietf//dtd html strict//",
          "-//ietf//dtd html//",
          "-//metrius//dtd metrius presentational//",
          "-//microsoft//dtd internet explorer 2.0 html strict//",
          "-//microsoft//dtd internet explorer 2.0 html//",
          "-//microsoft//dtd internet explorer 2.0 tables//",
          "-//microsoft//dtd internet explorer 3.0 html strict//",
          "-//microsoft//dtd internet explorer 3.0 html//",
          "-//microsoft//dtd internet explorer 3.0 tables//",
          "-//netscape comm. corp.//dtd html//",
          "-//netscape comm. corp.//dtd strict html//",
          "-//o'reilly and associates//dtd html 2.0//",
          "-//o'reilly and associates//dtd html extended 1.0//",
          "-//o'reilly and associates//dtd html extended relaxed 1.0//",
          "-//sq//dtd html 2.0 hotmetal + extensions//",
          "-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//",
          "-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//",
          "-//spyglass//dtd html 2.0 extended//",
          "-//sun microsystems corp.//dtd hotjava html//",
          "-//sun microsystems corp.//dtd hotjava strict html//",
          "-//w3c//dtd html 3 1995-03-24//",
          "-//w3c//dtd html 3.2 draft//",
          "-//w3c//dtd html 3.2 final//",
          "-//w3c//dtd html 3.2//",
          "-//w3c//dtd html 3.2s draft//",
          "-//w3c//dtd html 4.0 frameset//",
          "-//w3c//dtd html 4.0 transitional//",
          "-//w3c//dtd html experimental 19960712//",
          "-//w3c//dtd html experimental 970421//",
          "-//w3c//dtd w3 html//",
          "-//w3o//dtd w3 html 3.0//",
          "-//webtechs//dtd mozilla html 2.0//",
          "-//webtechs//dtd mozilla html//",
        ],
        eZ = [
          ...e$,
          "-//w3c//dtd html 4.01 frameset//",
          "-//w3c//dtd html 4.01 transitional//",
        ],
        eJ = new Set([
          "-//w3o//dtd w3 html strict 3.0//en//",
          "-/w3c/dtd html 4.0 transitional/en",
          "html",
        ]),
        e0 = [
          "-//w3c//dtd xhtml 1.0 frameset//",
          "-//w3c//dtd xhtml 1.0 transitional//",
        ],
        e1 = [
          ...e0,
          "-//w3c//dtd html 4.01 frameset//",
          "-//w3c//dtd html 4.01 transitional//",
        ];
      function e2(e, t) {
        return t.some((t) => e.startsWith(t));
      }
      let e5 = {
          TEXT_HTML: "text/html",
          APPLICATION_XML: "application/xhtml+xml",
        },
        e3 = new Map(
          [
            "attributeName",
            "attributeType",
            "baseFrequency",
            "baseProfile",
            "calcMode",
            "clipPathUnits",
            "diffuseConstant",
            "edgeMode",
            "filterUnits",
            "glyphRef",
            "gradientTransform",
            "gradientUnits",
            "kernelMatrix",
            "kernelUnitLength",
            "keyPoints",
            "keySplines",
            "keyTimes",
            "lengthAdjust",
            "limitingConeAngle",
            "markerHeight",
            "markerUnits",
            "markerWidth",
            "maskContentUnits",
            "maskUnits",
            "numOctaves",
            "pathLength",
            "patternContentUnits",
            "patternTransform",
            "patternUnits",
            "pointsAtX",
            "pointsAtY",
            "pointsAtZ",
            "preserveAlpha",
            "preserveAspectRatio",
            "primitiveUnits",
            "refX",
            "refY",
            "repeatCount",
            "repeatDur",
            "requiredExtensions",
            "requiredFeatures",
            "specularConstant",
            "specularExponent",
            "spreadMethod",
            "startOffset",
            "stdDeviation",
            "stitchTiles",
            "surfaceScale",
            "systemLanguage",
            "tableValues",
            "targetX",
            "targetY",
            "textLength",
            "viewBox",
            "viewTarget",
            "xChannelSelector",
            "yChannelSelector",
            "zoomAndPan",
          ].map((e) => [e.toLowerCase(), e])
        ),
        e8 = new Map([
          [
            "xlink:actuate",
            { prefix: "xlink", name: "actuate", namespace: k.XLINK },
          ],
          [
            "xlink:arcrole",
            { prefix: "xlink", name: "arcrole", namespace: k.XLINK },
          ],
          ["xlink:href", { prefix: "xlink", name: "href", namespace: k.XLINK }],
          ["xlink:role", { prefix: "xlink", name: "role", namespace: k.XLINK }],
          ["xlink:show", { prefix: "xlink", name: "show", namespace: k.XLINK }],
          [
            "xlink:title",
            { prefix: "xlink", name: "title", namespace: k.XLINK },
          ],
          ["xlink:type", { prefix: "xlink", name: "type", namespace: k.XLINK }],
          ["xml:lang", { prefix: "xml", name: "lang", namespace: k.XML }],
          ["xml:space", { prefix: "xml", name: "space", namespace: k.XML }],
          ["xmlns", { prefix: "", name: "xmlns", namespace: k.XMLNS }],
          [
            "xmlns:xlink",
            { prefix: "xmlns", name: "xlink", namespace: k.XMLNS },
          ],
        ]),
        e4 = new Map(
          [
            "altGlyph",
            "altGlyphDef",
            "altGlyphItem",
            "animateColor",
            "animateMotion",
            "animateTransform",
            "clipPath",
            "feBlend",
            "feColorMatrix",
            "feComponentTransfer",
            "feComposite",
            "feConvolveMatrix",
            "feDiffuseLighting",
            "feDisplacementMap",
            "feDistantLight",
            "feFlood",
            "feFuncA",
            "feFuncB",
            "feFuncG",
            "feFuncR",
            "feGaussianBlur",
            "feImage",
            "feMerge",
            "feMergeNode",
            "feMorphology",
            "feOffset",
            "fePointLight",
            "feSpecularLighting",
            "feSpotLight",
            "feTile",
            "feTurbulence",
            "foreignObject",
            "glyphRef",
            "linearGradient",
            "radialGradient",
            "textPath",
          ].map((e) => [e.toLowerCase(), e])
        ),
        e6 = new Set([
          O.B,
          O.BIG,
          O.BLOCKQUOTE,
          O.BODY,
          O.BR,
          O.CENTER,
          O.CODE,
          O.DD,
          O.DIV,
          O.DL,
          O.DT,
          O.EM,
          O.EMBED,
          O.H1,
          O.H2,
          O.H3,
          O.H4,
          O.H5,
          O.H6,
          O.HEAD,
          O.HR,
          O.I,
          O.IMG,
          O.LI,
          O.LISTING,
          O.MENU,
          O.META,
          O.NOBR,
          O.OL,
          O.P,
          O.PRE,
          O.RUBY,
          O.S,
          O.SMALL,
          O.SPAN,
          O.STRONG,
          O.STRIKE,
          O.SUB,
          O.SUP,
          O.TABLE,
          O.TT,
          O.U,
          O.UL,
          O.VAR,
        ]);
      function e9(e) {
        for (let t = 0; t < e.attrs.length; t++)
          if ("definitionurl" === e.attrs[t].name) {
            e.attrs[t].name = "definitionURL";
            break;
          }
      }
      function e7(e) {
        for (let t = 0; t < e.attrs.length; t++) {
          let r = e3.get(e.attrs[t].name);
          null != r && (e.attrs[t].name = r);
        }
      }
      function te(e) {
        for (let t = 0; t < e.attrs.length; t++) {
          let r = e8.get(e.attrs[t].name);
          r &&
            ((e.attrs[t].prefix = r.prefix),
            (e.attrs[t].name = r.name),
            (e.attrs[t].namespace = r.namespace));
        }
      }
      ((E = x || (x = {}))[(E.INITIAL = 0)] = "INITIAL"),
        (E[(E.BEFORE_HTML = 1)] = "BEFORE_HTML"),
        (E[(E.BEFORE_HEAD = 2)] = "BEFORE_HEAD"),
        (E[(E.IN_HEAD = 3)] = "IN_HEAD"),
        (E[(E.IN_HEAD_NO_SCRIPT = 4)] = "IN_HEAD_NO_SCRIPT"),
        (E[(E.AFTER_HEAD = 5)] = "AFTER_HEAD"),
        (E[(E.IN_BODY = 6)] = "IN_BODY"),
        (E[(E.TEXT = 7)] = "TEXT"),
        (E[(E.IN_TABLE = 8)] = "IN_TABLE"),
        (E[(E.IN_TABLE_TEXT = 9)] = "IN_TABLE_TEXT"),
        (E[(E.IN_CAPTION = 10)] = "IN_CAPTION"),
        (E[(E.IN_COLUMN_GROUP = 11)] = "IN_COLUMN_GROUP"),
        (E[(E.IN_TABLE_BODY = 12)] = "IN_TABLE_BODY"),
        (E[(E.IN_ROW = 13)] = "IN_ROW"),
        (E[(E.IN_CELL = 14)] = "IN_CELL"),
        (E[(E.IN_SELECT = 15)] = "IN_SELECT"),
        (E[(E.IN_SELECT_IN_TABLE = 16)] = "IN_SELECT_IN_TABLE"),
        (E[(E.IN_TEMPLATE = 17)] = "IN_TEMPLATE"),
        (E[(E.AFTER_BODY = 18)] = "AFTER_BODY"),
        (E[(E.IN_FRAMESET = 19)] = "IN_FRAMESET"),
        (E[(E.AFTER_FRAMESET = 20)] = "AFTER_FRAMESET"),
        (E[(E.AFTER_AFTER_BODY = 21)] = "AFTER_AFTER_BODY"),
        (E[(E.AFTER_AFTER_FRAMESET = 22)] = "AFTER_AFTER_FRAMESET");
      let tt = {
          startLine: -1,
          startCol: -1,
          startOffset: -1,
          endLine: -1,
          endCol: -1,
          endOffset: -1,
        },
        tr = new Set([O.TABLE, O.TBODY, O.TFOOT, O.THEAD, O.TR]),
        tn = {
          scriptingEnabled: !0,
          sourceCodeLocationInfo: !1,
          treeAdapter: eK,
          onParseError: null,
        };
      class ta {
        constructor(e, t, r = null, n = null) {
          (this.fragmentContext = r),
            (this.scriptHandler = n),
            (this.currentToken = null),
            (this.stopped = !1),
            (this.insertionMode = x.INITIAL),
            (this.originalInsertionMode = x.INITIAL),
            (this.headElement = null),
            (this.formElement = null),
            (this.currentNotInHTML = !1),
            (this.tmplInsertionModeStack = []),
            (this.pendingCharacterTokens = []),
            (this.hasNonWhitespacePendingCharacterToken = !1),
            (this.framesetOk = !0),
            (this.skipNextNewLine = !1),
            (this.fosterParentingEnabled = !1),
            (this.options = { ...tn, ...e }),
            (this.treeAdapter = this.options.treeAdapter),
            (this.onParseError = this.options.onParseError),
            this.onParseError && (this.options.sourceCodeLocationInfo = !0),
            (this.document = null != t ? t : this.treeAdapter.createDocument()),
            (this.tokenizer = new ew(this.options, this)),
            (this.activeFormattingElements = new eQ(this.treeAdapter)),
            (this.fragmentContextID = r
              ? eS(this.treeAdapter.getTagName(r))
              : O.UNKNOWN),
            this._setContextModes(
              null != r ? r : this.document,
              this.fragmentContextID
            ),
            (this.openElements = new ej(this.document, this.treeAdapter, this));
        }
        static parse(e, t) {
          let r = new this(t);
          return r.tokenizer.write(e, !0), r.document;
        }
        static getFragmentParser(e, t) {
          let r = { ...tn, ...t };
          null != e ||
            (e = r.treeAdapter.createElement(v.TEMPLATE, k.HTML, []));
          let n = r.treeAdapter.createElement("documentmock", k.HTML, []),
            a = new this(r, n, e);
          return (
            a.fragmentContextID === O.TEMPLATE &&
              a.tmplInsertionModeStack.unshift(x.IN_TEMPLATE),
            a._initTokenizerForFragmentParsing(),
            a._insertFakeRootElement(),
            a._resetInsertionMode(),
            a._findFormInFragmentContext(),
            a
          );
        }
        getFragment() {
          let e = this.treeAdapter.getFirstChild(this.document),
            t = this.treeAdapter.createDocumentFragment();
          return this._adoptNodes(e, t), t;
        }
        _err(e, t, r) {
          var n;
          if (!this.onParseError) return;
          let a = null !== (n = e.location) && void 0 !== n ? n : tt,
            i = {
              code: t,
              startLine: a.startLine,
              startCol: a.startCol,
              startOffset: a.startOffset,
              endLine: r ? a.startLine : a.endLine,
              endCol: r ? a.startCol : a.endCol,
              endOffset: r ? a.startOffset : a.endOffset,
            };
          this.onParseError(i);
        }
        onItemPush(e, t, r) {
          var n, a;
          null === (a = (n = this.treeAdapter).onItemPush) ||
            void 0 === a ||
            a.call(n, e),
            r && this.openElements.stackTop > 0 && this._setContextModes(e, t);
        }
        onItemPop(e, t) {
          var r, n;
          if (
            (this.options.sourceCodeLocationInfo &&
              this._setEndLocation(e, this.currentToken),
            null === (n = (r = this.treeAdapter).onItemPop) ||
              void 0 === n ||
              n.call(r, e, this.openElements.current),
            t)
          ) {
            let e, t;
            0 === this.openElements.stackTop && this.fragmentContext
              ? ((e = this.fragmentContext), (t = this.fragmentContextID))
              : ({ current: e, currentTagId: t } = this.openElements),
              this._setContextModes(e, t);
          }
        }
        _setContextModes(e, t) {
          let r =
            e === this.document ||
            this.treeAdapter.getNamespaceURI(e) === k.HTML;
          (this.currentNotInHTML = !r),
            (this.tokenizer.inForeignNode =
              !r && !this._isIntegrationPoint(t, e));
        }
        _switchToTextParsing(e, t) {
          this._insertElement(e, k.HTML),
            (this.tokenizer.state = t),
            (this.originalInsertionMode = this.insertionMode),
            (this.insertionMode = x.TEXT);
        }
        switchToPlaintextParsing() {
          (this.insertionMode = x.TEXT),
            (this.originalInsertionMode = x.IN_BODY),
            (this.tokenizer.state = eI.PLAINTEXT);
        }
        _getAdjustedCurrentElement() {
          return 0 === this.openElements.stackTop && this.fragmentContext
            ? this.fragmentContext
            : this.openElements.current;
        }
        _findFormInFragmentContext() {
          let e = this.fragmentContext;
          for (; e; ) {
            if (this.treeAdapter.getTagName(e) === v.FORM) {
              this.formElement = e;
              break;
            }
            e = this.treeAdapter.getParentNode(e);
          }
        }
        _initTokenizerForFragmentParsing() {
          if (
            this.fragmentContext &&
            this.treeAdapter.getNamespaceURI(this.fragmentContext) === k.HTML
          )
            switch (this.fragmentContextID) {
              case O.TITLE:
              case O.TEXTAREA:
                this.tokenizer.state = eI.RCDATA;
                break;
              case O.STYLE:
              case O.XMP:
              case O.IFRAME:
              case O.NOEMBED:
              case O.NOFRAMES:
              case O.NOSCRIPT:
                this.tokenizer.state = eI.RAWTEXT;
                break;
              case O.SCRIPT:
                this.tokenizer.state = eI.SCRIPT_DATA;
                break;
              case O.PLAINTEXT:
                this.tokenizer.state = eI.PLAINTEXT;
            }
        }
        _setDocumentType(e) {
          let t = e.name || "",
            r = e.publicId || "",
            n = e.systemId || "";
          if (
            (this.treeAdapter.setDocumentType(this.document, t, r, n),
            e.location)
          ) {
            let t = this.treeAdapter
              .getChildNodes(this.document)
              .find((e) => this.treeAdapter.isDocumentTypeNode(e));
            t && this.treeAdapter.setNodeSourceCodeLocation(t, e.location);
          }
        }
        _attachElementToTree(e, t) {
          if (this.options.sourceCodeLocationInfo) {
            let r = t && { ...t, startTag: t };
            this.treeAdapter.setNodeSourceCodeLocation(e, r);
          }
          if (this._shouldFosterParentOnInsertion())
            this._fosterParentElement(e);
          else {
            let t = this.openElements.currentTmplContentOrNode;
            this.treeAdapter.appendChild(t, e);
          }
        }
        _appendElement(e, t) {
          let r = this.treeAdapter.createElement(e.tagName, t, e.attrs);
          this._attachElementToTree(r, e.location);
        }
        _insertElement(e, t) {
          let r = this.treeAdapter.createElement(e.tagName, t, e.attrs);
          this._attachElementToTree(r, e.location),
            this.openElements.push(r, e.tagID);
        }
        _insertFakeElement(e, t) {
          let r = this.treeAdapter.createElement(e, k.HTML, []);
          this._attachElementToTree(r, null), this.openElements.push(r, t);
        }
        _insertTemplate(e) {
          let t = this.treeAdapter.createElement(e.tagName, k.HTML, e.attrs),
            r = this.treeAdapter.createDocumentFragment();
          this.treeAdapter.setTemplateContent(t, r),
            this._attachElementToTree(t, e.location),
            this.openElements.push(t, e.tagID),
            this.options.sourceCodeLocationInfo &&
              this.treeAdapter.setNodeSourceCodeLocation(r, null);
        }
        _insertFakeRootElement() {
          let e = this.treeAdapter.createElement(v.HTML, k.HTML, []);
          this.options.sourceCodeLocationInfo &&
            this.treeAdapter.setNodeSourceCodeLocation(e, null),
            this.treeAdapter.appendChild(this.openElements.current, e),
            this.openElements.push(e, O.HTML);
        }
        _appendCommentNode(e, t) {
          let r = this.treeAdapter.createCommentNode(e.data);
          this.treeAdapter.appendChild(t, r),
            this.options.sourceCodeLocationInfo &&
              this.treeAdapter.setNodeSourceCodeLocation(r, e.location);
        }
        _insertCharacters(e) {
          let t, r;
          if (
            (this._shouldFosterParentOnInsertion()
              ? (({ parent: t, beforeElement: r } =
                  this._findFosterParentingLocation()),
                r
                  ? this.treeAdapter.insertTextBefore(t, e.chars, r)
                  : this.treeAdapter.insertText(t, e.chars))
              : ((t = this.openElements.currentTmplContentOrNode),
                this.treeAdapter.insertText(t, e.chars)),
            !e.location)
          )
            return;
          let n = this.treeAdapter.getChildNodes(t),
            a = r ? n.lastIndexOf(r) : n.length,
            i = n[a - 1];
          if (this.treeAdapter.getNodeSourceCodeLocation(i)) {
            let { endLine: t, endCol: r, endOffset: n } = e.location;
            this.treeAdapter.updateNodeSourceCodeLocation(i, {
              endLine: t,
              endCol: r,
              endOffset: n,
            });
          } else
            this.options.sourceCodeLocationInfo &&
              this.treeAdapter.setNodeSourceCodeLocation(i, e.location);
        }
        _adoptNodes(e, t) {
          for (
            let r = this.treeAdapter.getFirstChild(e);
            r;
            r = this.treeAdapter.getFirstChild(e)
          )
            this.treeAdapter.detachNode(r), this.treeAdapter.appendChild(t, r);
        }
        _setEndLocation(e, t) {
          if (this.treeAdapter.getNodeSourceCodeLocation(e) && t.location) {
            let r = t.location,
              n = this.treeAdapter.getTagName(e),
              a =
                t.type === b.END_TAG && n === t.tagName
                  ? {
                      endTag: { ...r },
                      endLine: r.endLine,
                      endCol: r.endCol,
                      endOffset: r.endOffset,
                    }
                  : {
                      endLine: r.startLine,
                      endCol: r.startCol,
                      endOffset: r.startOffset,
                    };
            this.treeAdapter.updateNodeSourceCodeLocation(e, a);
          }
        }
        shouldProcessStartTagTokenInForeignContent(e) {
          let t, r;
          return (
            !!this.currentNotInHTML &&
            (0 === this.openElements.stackTop && this.fragmentContext
              ? ((t = this.fragmentContext), (r = this.fragmentContextID))
              : ({ current: t, currentTagId: r } = this.openElements),
            (e.tagID !== O.SVG ||
              this.treeAdapter.getTagName(t) !== v.ANNOTATION_XML ||
              this.treeAdapter.getNamespaceURI(t) !== k.MATHML) &&
              (this.tokenizer.inForeignNode ||
                ((e.tagID === O.MGLYPH || e.tagID === O.MALIGNMARK) &&
                  !this._isIntegrationPoint(r, t, k.HTML))))
          );
        }
        _processToken(e) {
          switch (e.type) {
            case b.CHARACTER:
              this.onCharacter(e);
              break;
            case b.NULL_CHARACTER:
              this.onNullCharacter(e);
              break;
            case b.COMMENT:
              this.onComment(e);
              break;
            case b.DOCTYPE:
              this.onDoctype(e);
              break;
            case b.START_TAG:
              this._processStartTag(e);
              break;
            case b.END_TAG:
              this.onEndTag(e);
              break;
            case b.EOF:
              this.onEof(e);
              break;
            case b.WHITESPACE_CHARACTER:
              this.onWhitespaceCharacter(e);
          }
        }
        _isIntegrationPoint(e, t, r) {
          let n = this.treeAdapter.getNamespaceURI(t),
            a = this.treeAdapter.getAttrList(t);
          return (
            ((!r || r === k.HTML) &&
              (function (e, t, r) {
                if (t === k.MATHML && e === O.ANNOTATION_XML) {
                  for (let e = 0; e < r.length; e++)
                    if (r[e].name === N.ENCODING) {
                      let t = r[e].value.toLowerCase();
                      return t === e5.TEXT_HTML || t === e5.APPLICATION_XML;
                    }
                }
                return (
                  t === k.SVG &&
                  (e === O.FOREIGN_OBJECT || e === O.DESC || e === O.TITLE)
                );
              })(e, n, a)) ||
            ((!r || r === k.MATHML) &&
              n === k.MATHML &&
              (e === O.MI ||
                e === O.MO ||
                e === O.MN ||
                e === O.MS ||
                e === O.MTEXT))
          );
        }
        _reconstructActiveFormattingElements() {
          let e = this.activeFormattingElements.entries.length;
          if (e) {
            let t = this.activeFormattingElements.entries.findIndex(
                (e) =>
                  e.type === L.Marker || this.openElements.contains(e.element)
              ),
              r = t < 0 ? e - 1 : t - 1;
            for (let e = r; e >= 0; e--) {
              let t = this.activeFormattingElements.entries[e];
              this._insertElement(
                t.token,
                this.treeAdapter.getNamespaceURI(t.element)
              ),
                (t.element = this.openElements.current);
            }
          }
        }
        _closeTableCell() {
          this.openElements.generateImpliedEndTags(),
            this.openElements.popUntilTableCellPopped(),
            this.activeFormattingElements.clearToLastMarker(),
            (this.insertionMode = x.IN_ROW);
        }
        _closePElement() {
          this.openElements.generateImpliedEndTagsWithExclusion(O.P),
            this.openElements.popUntilTagNamePopped(O.P);
        }
        _resetInsertionMode() {
          for (let e = this.openElements.stackTop; e >= 0; e--)
            switch (
              0 === e && this.fragmentContext
                ? this.fragmentContextID
                : this.openElements.tagIDs[e]
            ) {
              case O.TR:
                this.insertionMode = x.IN_ROW;
                return;
              case O.TBODY:
              case O.THEAD:
              case O.TFOOT:
                this.insertionMode = x.IN_TABLE_BODY;
                return;
              case O.CAPTION:
                this.insertionMode = x.IN_CAPTION;
                return;
              case O.COLGROUP:
                this.insertionMode = x.IN_COLUMN_GROUP;
                return;
              case O.TABLE:
                this.insertionMode = x.IN_TABLE;
                return;
              case O.BODY:
                this.insertionMode = x.IN_BODY;
                return;
              case O.FRAMESET:
                this.insertionMode = x.IN_FRAMESET;
                return;
              case O.SELECT:
                this._resetInsertionModeForSelect(e);
                return;
              case O.TEMPLATE:
                this.insertionMode = this.tmplInsertionModeStack[0];
                return;
              case O.HTML:
                this.insertionMode = this.headElement
                  ? x.AFTER_HEAD
                  : x.BEFORE_HEAD;
                return;
              case O.TD:
              case O.TH:
                if (e > 0) {
                  this.insertionMode = x.IN_CELL;
                  return;
                }
                break;
              case O.HEAD:
                if (e > 0) {
                  this.insertionMode = x.IN_HEAD;
                  return;
                }
            }
          this.insertionMode = x.IN_BODY;
        }
        _resetInsertionModeForSelect(e) {
          if (e > 0)
            for (let t = e - 1; t > 0; t--) {
              let e = this.openElements.tagIDs[t];
              if (e === O.TEMPLATE) break;
              if (e === O.TABLE) {
                this.insertionMode = x.IN_SELECT_IN_TABLE;
                return;
              }
            }
          this.insertionMode = x.IN_SELECT;
        }
        _isElementCausesFosterParenting(e) {
          return tr.has(e);
        }
        _shouldFosterParentOnInsertion() {
          return (
            this.fosterParentingEnabled &&
            this._isElementCausesFosterParenting(this.openElements.currentTagId)
          );
        }
        _findFosterParentingLocation() {
          for (let e = this.openElements.stackTop; e >= 0; e--) {
            let t = this.openElements.items[e];
            switch (this.openElements.tagIDs[e]) {
              case O.TEMPLATE:
                if (this.treeAdapter.getNamespaceURI(t) === k.HTML)
                  return {
                    parent: this.treeAdapter.getTemplateContent(t),
                    beforeElement: null,
                  };
                break;
              case O.TABLE: {
                let r = this.treeAdapter.getParentNode(t);
                if (r) return { parent: r, beforeElement: t };
                return {
                  parent: this.openElements.items[e - 1],
                  beforeElement: null,
                };
              }
            }
          }
          return { parent: this.openElements.items[0], beforeElement: null };
        }
        _fosterParentElement(e) {
          let t = this._findFosterParentingLocation();
          t.beforeElement
            ? this.treeAdapter.insertBefore(t.parent, e, t.beforeElement)
            : this.treeAdapter.appendChild(t.parent, e);
        }
        _isSpecialElement(e, t) {
          return ek[this.treeAdapter.getNamespaceURI(e)].has(t);
        }
        onCharacter(e) {
          if (((this.skipNextNewLine = !1), this.tokenizer.inForeignNode)) {
            this._insertCharacters(e), (this.framesetOk = !1);
            return;
          }
          switch (this.insertionMode) {
            case x.INITIAL:
              tl(this, e);
              break;
            case x.BEFORE_HTML:
              tc(this, e);
              break;
            case x.BEFORE_HEAD:
              tu(this, e);
              break;
            case x.IN_HEAD:
              th(this, e);
              break;
            case x.IN_HEAD_NO_SCRIPT:
              tf(this, e);
              break;
            case x.AFTER_HEAD:
              tm(this, e);
              break;
            case x.IN_BODY:
            case x.IN_CAPTION:
            case x.IN_CELL:
            case x.IN_TEMPLATE:
              tT(this, e);
              break;
            case x.TEXT:
            case x.IN_SELECT:
            case x.IN_SELECT_IN_TABLE:
              this._insertCharacters(e);
              break;
            case x.IN_TABLE:
            case x.IN_TABLE_BODY:
            case x.IN_ROW:
              tN(this, e);
              break;
            case x.IN_TABLE_TEXT:
              tL(this, e);
              break;
            case x.IN_COLUMN_GROUP:
              tM(this, e);
              break;
            case x.AFTER_BODY:
              tz(this, e);
              break;
            case x.AFTER_AFTER_BODY:
              tj(this, e);
          }
        }
        onNullCharacter(e) {
          if (((this.skipNextNewLine = !1), this.tokenizer.inForeignNode)) {
            (e.chars = "�"), this._insertCharacters(e);
            return;
          }
          switch (this.insertionMode) {
            case x.INITIAL:
              tl(this, e);
              break;
            case x.BEFORE_HTML:
              tc(this, e);
              break;
            case x.BEFORE_HEAD:
              tu(this, e);
              break;
            case x.IN_HEAD:
              th(this, e);
              break;
            case x.IN_HEAD_NO_SCRIPT:
              tf(this, e);
              break;
            case x.AFTER_HEAD:
              tm(this, e);
              break;
            case x.TEXT:
              this._insertCharacters(e);
              break;
            case x.IN_TABLE:
            case x.IN_TABLE_BODY:
            case x.IN_ROW:
              tN(this, e);
              break;
            case x.IN_COLUMN_GROUP:
              tM(this, e);
              break;
            case x.AFTER_BODY:
              tz(this, e);
              break;
            case x.AFTER_AFTER_BODY:
              tj(this, e);
          }
        }
        onComment(e) {
          if (((this.skipNextNewLine = !1), this.currentNotInHTML)) {
            to(this, e);
            return;
          }
          switch (this.insertionMode) {
            case x.INITIAL:
            case x.BEFORE_HTML:
            case x.BEFORE_HEAD:
            case x.IN_HEAD:
            case x.IN_HEAD_NO_SCRIPT:
            case x.AFTER_HEAD:
            case x.IN_BODY:
            case x.IN_TABLE:
            case x.IN_CAPTION:
            case x.IN_COLUMN_GROUP:
            case x.IN_TABLE_BODY:
            case x.IN_ROW:
            case x.IN_CELL:
            case x.IN_SELECT:
            case x.IN_SELECT_IN_TABLE:
            case x.IN_TEMPLATE:
            case x.IN_FRAMESET:
            case x.AFTER_FRAMESET:
              to(this, e);
              break;
            case x.IN_TABLE_TEXT:
              tx(this, e);
              break;
            case x.AFTER_BODY:
              !(function (e, t) {
                e._appendCommentNode(t, e.openElements.items[0]);
              })(this, e);
              break;
            case x.AFTER_AFTER_BODY:
            case x.AFTER_AFTER_FRAMESET:
              !(function (e, t) {
                e._appendCommentNode(t, e.document);
              })(this, e);
          }
        }
        onDoctype(e) {
          switch (((this.skipNextNewLine = !1), this.insertionMode)) {
            case x.INITIAL:
              !(function (e, t) {
                e._setDocumentType(t);
                let r = t.forceQuirks
                  ? I.QUIRKS
                  : (function (e) {
                      if (e.name !== eX) return I.QUIRKS;
                      let { systemId: t } = e;
                      if (
                        t &&
                        "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd" ===
                          t.toLowerCase()
                      )
                        return I.QUIRKS;
                      let { publicId: r } = e;
                      if (null !== r) {
                        if (((r = r.toLowerCase()), eJ.has(r))) return I.QUIRKS;
                        let e = null === t ? eZ : e$;
                        if (e2(r, e)) return I.QUIRKS;
                        if (e2(r, (e = null === t ? e0 : e1)))
                          return I.LIMITED_QUIRKS;
                      }
                      return I.NO_QUIRKS;
                    })(t);
                (t.name === eX &&
                  null === t.publicId &&
                  (null === t.systemId ||
                    "about:legacy-compat" === t.systemId)) ||
                  e._err(t, A.nonConformingDoctype),
                  e.treeAdapter.setDocumentMode(e.document, r),
                  (e.insertionMode = x.BEFORE_HTML);
              })(this, e);
              break;
            case x.BEFORE_HEAD:
            case x.IN_HEAD:
            case x.IN_HEAD_NO_SCRIPT:
            case x.AFTER_HEAD:
              this._err(e, A.misplacedDoctype);
              break;
            case x.IN_TABLE_TEXT:
              tx(this, e);
          }
        }
        onStartTag(e) {
          (this.skipNextNewLine = !1),
            (this.currentToken = e),
            this._processStartTag(e),
            e.selfClosing &&
              !e.ackSelfClosing &&
              this._err(e, A.nonVoidHtmlElementStartTagWithTrailingSolidus);
        }
        _processStartTag(e) {
          this.shouldProcessStartTagTokenInForeignContent(e)
            ? (function (e, t) {
                if (
                  (function (e) {
                    let t = e.tagID;
                    return (
                      (t === O.FONT &&
                        e.attrs.some(
                          ({ name: e }) =>
                            e === N.COLOR || e === N.SIZE || e === N.FACE
                        )) ||
                      e6.has(t)
                    );
                  })(t)
                )
                  tW(e), e._startTagOutsideForeignContent(t);
                else {
                  let r = e._getAdjustedCurrentElement(),
                    n = e.treeAdapter.getNamespaceURI(r);
                  n === k.MATHML
                    ? e9(t)
                    : n === k.SVG &&
                      ((function (e) {
                        let t = e4.get(e.tagName);
                        null != t &&
                          ((e.tagName = t), (e.tagID = eS(e.tagName)));
                      })(t),
                      e7(t)),
                    te(t),
                    t.selfClosing
                      ? e._appendElement(t, n)
                      : e._insertElement(t, n),
                    (t.ackSelfClosing = !0);
                }
              })(this, e)
            : this._startTagOutsideForeignContent(e);
        }
        _startTagOutsideForeignContent(e) {
          switch (this.insertionMode) {
            case x.INITIAL:
              tl(this, e);
              break;
            case x.BEFORE_HTML:
              e.tagID === O.HTML
                ? (this._insertElement(e, k.HTML),
                  (this.insertionMode = x.BEFORE_HEAD))
                : tc(this, e);
              break;
            case x.BEFORE_HEAD:
              !(function (e, t) {
                switch (t.tagID) {
                  case O.HTML:
                    t_(e, t);
                    break;
                  case O.HEAD:
                    e._insertElement(t, k.HTML),
                      (e.headElement = e.openElements.current),
                      (e.insertionMode = x.IN_HEAD);
                    break;
                  default:
                    tu(e, t);
                }
              })(this, e);
              break;
            case x.IN_HEAD:
              tp(this, e);
              break;
            case x.IN_HEAD_NO_SCRIPT:
              !(function (e, t) {
                switch (t.tagID) {
                  case O.HTML:
                    t_(e, t);
                    break;
                  case O.BASEFONT:
                  case O.BGSOUND:
                  case O.HEAD:
                  case O.LINK:
                  case O.META:
                  case O.NOFRAMES:
                  case O.STYLE:
                    tp(e, t);
                    break;
                  case O.NOSCRIPT:
                    e._err(t, A.nestedNoscriptInHead);
                    break;
                  default:
                    tf(e, t);
                }
              })(this, e);
              break;
            case x.AFTER_HEAD:
              !(function (e, t) {
                switch (t.tagID) {
                  case O.HTML:
                    t_(e, t);
                    break;
                  case O.BODY:
                    e._insertElement(t, k.HTML),
                      (e.framesetOk = !1),
                      (e.insertionMode = x.IN_BODY);
                    break;
                  case O.FRAMESET:
                    e._insertElement(t, k.HTML),
                      (e.insertionMode = x.IN_FRAMESET);
                    break;
                  case O.BASE:
                  case O.BASEFONT:
                  case O.BGSOUND:
                  case O.LINK:
                  case O.META:
                  case O.NOFRAMES:
                  case O.SCRIPT:
                  case O.STYLE:
                  case O.TEMPLATE:
                  case O.TITLE:
                    e._err(t, A.abandonedHeadElementChild),
                      e.openElements.push(e.headElement, O.HEAD),
                      tp(e, t),
                      e.openElements.remove(e.headElement);
                    break;
                  case O.HEAD:
                    e._err(t, A.misplacedStartTagForHeadElement);
                    break;
                  default:
                    tm(e, t);
                }
              })(this, e);
              break;
            case x.IN_BODY:
              t_(this, e);
              break;
            case x.IN_TABLE:
              tI(this, e);
              break;
            case x.IN_TABLE_TEXT:
              tx(this, e);
              break;
            case x.IN_CAPTION:
              !(function (e, t) {
                let r = t.tagID;
                tw.has(r)
                  ? e.openElements.hasInTableScope(O.CAPTION) &&
                    (e.openElements.generateImpliedEndTags(),
                    e.openElements.popUntilTagNamePopped(O.CAPTION),
                    e.activeFormattingElements.clearToLastMarker(),
                    (e.insertionMode = x.IN_TABLE),
                    tI(e, t))
                  : t_(e, t);
              })(this, e);
              break;
            case x.IN_COLUMN_GROUP:
              tP(this, e);
              break;
            case x.IN_TABLE_BODY:
              tB(this, e);
              break;
            case x.IN_ROW:
              tU(this, e);
              break;
            case x.IN_CELL:
              !(function (e, t) {
                let r = t.tagID;
                tw.has(r)
                  ? (e.openElements.hasInTableScope(O.TD) ||
                      e.openElements.hasInTableScope(O.TH)) &&
                    (e._closeTableCell(), tU(e, t))
                  : t_(e, t);
              })(this, e);
              break;
            case x.IN_SELECT:
              tq(this, e);
              break;
            case x.IN_SELECT_IN_TABLE:
              !(function (e, t) {
                let r = t.tagID;
                r === O.CAPTION ||
                r === O.TABLE ||
                r === O.TBODY ||
                r === O.TFOOT ||
                r === O.THEAD ||
                r === O.TR ||
                r === O.TD ||
                r === O.TH
                  ? (e.openElements.popUntilTagNamePopped(O.SELECT),
                    e._resetInsertionMode(),
                    e._processStartTag(t))
                  : tq(e, t);
              })(this, e);
              break;
            case x.IN_TEMPLATE:
              !(function (e, t) {
                switch (t.tagID) {
                  case O.BASE:
                  case O.BASEFONT:
                  case O.BGSOUND:
                  case O.LINK:
                  case O.META:
                  case O.NOFRAMES:
                  case O.SCRIPT:
                  case O.STYLE:
                  case O.TEMPLATE:
                  case O.TITLE:
                    tp(e, t);
                    break;
                  case O.CAPTION:
                  case O.COLGROUP:
                  case O.TBODY:
                  case O.TFOOT:
                  case O.THEAD:
                    (e.tmplInsertionModeStack[0] = x.IN_TABLE),
                      (e.insertionMode = x.IN_TABLE),
                      tI(e, t);
                    break;
                  case O.COL:
                    (e.tmplInsertionModeStack[0] = x.IN_COLUMN_GROUP),
                      (e.insertionMode = x.IN_COLUMN_GROUP),
                      tP(e, t);
                    break;
                  case O.TR:
                    (e.tmplInsertionModeStack[0] = x.IN_TABLE_BODY),
                      (e.insertionMode = x.IN_TABLE_BODY),
                      tB(e, t);
                    break;
                  case O.TD:
                  case O.TH:
                    (e.tmplInsertionModeStack[0] = x.IN_ROW),
                      (e.insertionMode = x.IN_ROW),
                      tU(e, t);
                    break;
                  default:
                    (e.tmplInsertionModeStack[0] = x.IN_BODY),
                      (e.insertionMode = x.IN_BODY),
                      t_(e, t);
                }
              })(this, e);
              break;
            case x.AFTER_BODY:
              e.tagID === O.HTML ? t_(this, e) : tz(this, e);
              break;
            case x.IN_FRAMESET:
              !(function (e, t) {
                switch (t.tagID) {
                  case O.HTML:
                    t_(e, t);
                    break;
                  case O.FRAMESET:
                    e._insertElement(t, k.HTML);
                    break;
                  case O.FRAME:
                    e._appendElement(t, k.HTML), (t.ackSelfClosing = !0);
                    break;
                  case O.NOFRAMES:
                    tp(e, t);
                }
              })(this, e);
              break;
            case x.AFTER_FRAMESET:
              !(function (e, t) {
                switch (t.tagID) {
                  case O.HTML:
                    t_(e, t);
                    break;
                  case O.NOFRAMES:
                    tp(e, t);
                }
              })(this, e);
              break;
            case x.AFTER_AFTER_BODY:
              e.tagID === O.HTML ? t_(this, e) : tj(this, e);
              break;
            case x.AFTER_AFTER_FRAMESET:
              !(function (e, t) {
                switch (t.tagID) {
                  case O.HTML:
                    t_(e, t);
                    break;
                  case O.NOFRAMES:
                    tp(e, t);
                }
              })(this, e);
          }
        }
        onEndTag(e) {
          (this.skipNextNewLine = !1),
            (this.currentToken = e),
            this.currentNotInHTML
              ? (function (e, t) {
                  if (t.tagID === O.P || t.tagID === O.BR) {
                    tW(e), e._endTagOutsideForeignContent(t);
                    return;
                  }
                  for (let r = e.openElements.stackTop; r > 0; r--) {
                    let n = e.openElements.items[r];
                    if (e.treeAdapter.getNamespaceURI(n) === k.HTML) {
                      e._endTagOutsideForeignContent(t);
                      break;
                    }
                    let a = e.treeAdapter.getTagName(n);
                    if (a.toLowerCase() === t.tagName) {
                      (t.tagName = a), e.openElements.shortenToLength(r);
                      break;
                    }
                  }
                })(this, e)
              : this._endTagOutsideForeignContent(e);
        }
        _endTagOutsideForeignContent(e) {
          var t;
          switch (this.insertionMode) {
            case x.INITIAL:
              tl(this, e);
              break;
            case x.BEFORE_HTML:
              !(function (e, t) {
                let r = t.tagID;
                (r === O.HTML || r === O.HEAD || r === O.BODY || r === O.BR) &&
                  tc(e, t);
              })(this, e);
              break;
            case x.BEFORE_HEAD:
              !(function (e, t) {
                let r = t.tagID;
                r === O.HEAD || r === O.BODY || r === O.HTML || r === O.BR
                  ? tu(e, t)
                  : e._err(t, A.endTagWithoutMatchingOpenElement);
              })(this, e);
              break;
            case x.IN_HEAD:
              !(function (e, t) {
                switch (t.tagID) {
                  case O.HEAD:
                    e.openElements.pop(), (e.insertionMode = x.AFTER_HEAD);
                    break;
                  case O.BODY:
                  case O.BR:
                  case O.HTML:
                    th(e, t);
                    break;
                  case O.TEMPLATE:
                    td(e, t);
                    break;
                  default:
                    e._err(t, A.endTagWithoutMatchingOpenElement);
                }
              })(this, e);
              break;
            case x.IN_HEAD_NO_SCRIPT:
              !(function (e, t) {
                switch (t.tagID) {
                  case O.NOSCRIPT:
                    e.openElements.pop(), (e.insertionMode = x.IN_HEAD);
                    break;
                  case O.BR:
                    tf(e, t);
                    break;
                  default:
                    e._err(t, A.endTagWithoutMatchingOpenElement);
                }
              })(this, e);
              break;
            case x.AFTER_HEAD:
              !(function (e, t) {
                switch (t.tagID) {
                  case O.BODY:
                  case O.HTML:
                  case O.BR:
                    tm(e, t);
                    break;
                  case O.TEMPLATE:
                    td(e, t);
                    break;
                  default:
                    e._err(t, A.endTagWithoutMatchingOpenElement);
                }
              })(this, e);
              break;
            case x.IN_BODY:
              tC(this, e);
              break;
            case x.TEXT:
              e.tagID === O.SCRIPT &&
                (null === (t = this.scriptHandler) ||
                  void 0 === t ||
                  t.call(this, this.openElements.current)),
                this.openElements.pop(),
                (this.insertionMode = this.originalInsertionMode);
              break;
            case x.IN_TABLE:
              tv(this, e);
              break;
            case x.IN_TABLE_TEXT:
              tx(this, e);
              break;
            case x.IN_CAPTION:
              !(function (e, t) {
                let r = t.tagID;
                switch (r) {
                  case O.CAPTION:
                  case O.TABLE:
                    e.openElements.hasInTableScope(O.CAPTION) &&
                      (e.openElements.generateImpliedEndTags(),
                      e.openElements.popUntilTagNamePopped(O.CAPTION),
                      e.activeFormattingElements.clearToLastMarker(),
                      (e.insertionMode = x.IN_TABLE),
                      r === O.TABLE && tv(e, t));
                    break;
                  case O.BODY:
                  case O.COL:
                  case O.COLGROUP:
                  case O.HTML:
                  case O.TBODY:
                  case O.TD:
                  case O.TFOOT:
                  case O.TH:
                  case O.THEAD:
                  case O.TR:
                    break;
                  default:
                    tC(e, t);
                }
              })(this, e);
              break;
            case x.IN_COLUMN_GROUP:
              !(function (e, t) {
                switch (t.tagID) {
                  case O.COLGROUP:
                    e.openElements.currentTagId === O.COLGROUP &&
                      (e.openElements.pop(), (e.insertionMode = x.IN_TABLE));
                    break;
                  case O.TEMPLATE:
                    td(e, t);
                    break;
                  case O.COL:
                    break;
                  default:
                    tM(e, t);
                }
              })(this, e);
              break;
            case x.IN_TABLE_BODY:
              tF(this, e);
              break;
            case x.IN_ROW:
              tH(this, e);
              break;
            case x.IN_CELL:
              !(function (e, t) {
                let r = t.tagID;
                switch (r) {
                  case O.TD:
                  case O.TH:
                    e.openElements.hasInTableScope(r) &&
                      (e.openElements.generateImpliedEndTags(),
                      e.openElements.popUntilTagNamePopped(r),
                      e.activeFormattingElements.clearToLastMarker(),
                      (e.insertionMode = x.IN_ROW));
                    break;
                  case O.TABLE:
                  case O.TBODY:
                  case O.TFOOT:
                  case O.THEAD:
                  case O.TR:
                    e.openElements.hasInTableScope(r) &&
                      (e._closeTableCell(), tH(e, t));
                    break;
                  case O.BODY:
                  case O.CAPTION:
                  case O.COL:
                  case O.COLGROUP:
                  case O.HTML:
                    break;
                  default:
                    tC(e, t);
                }
              })(this, e);
              break;
            case x.IN_SELECT:
              tG(this, e);
              break;
            case x.IN_SELECT_IN_TABLE:
              !(function (e, t) {
                let r = t.tagID;
                r === O.CAPTION ||
                r === O.TABLE ||
                r === O.TBODY ||
                r === O.TFOOT ||
                r === O.THEAD ||
                r === O.TR ||
                r === O.TD ||
                r === O.TH
                  ? e.openElements.hasInTableScope(r) &&
                    (e.openElements.popUntilTagNamePopped(O.SELECT),
                    e._resetInsertionMode(),
                    e.onEndTag(t))
                  : tG(e, t);
              })(this, e);
              break;
            case x.IN_TEMPLATE:
              e.tagID === O.TEMPLATE && td(this, e);
              break;
            case x.AFTER_BODY:
              tV(this, e);
              break;
            case x.IN_FRAMESET:
              e.tagID !== O.FRAMESET ||
                this.openElements.isRootHtmlElementCurrent() ||
                (this.openElements.pop(),
                this.fragmentContext ||
                  this.openElements.currentTagId === O.FRAMESET ||
                  (this.insertionMode = x.AFTER_FRAMESET));
              break;
            case x.AFTER_FRAMESET:
              e.tagID === O.HTML &&
                (this.insertionMode = x.AFTER_AFTER_FRAMESET);
              break;
            case x.AFTER_AFTER_BODY:
              tj(this, e);
          }
        }
        onEof(e) {
          switch (this.insertionMode) {
            case x.INITIAL:
              tl(this, e);
              break;
            case x.BEFORE_HTML:
              tc(this, e);
              break;
            case x.BEFORE_HEAD:
              tu(this, e);
              break;
            case x.IN_HEAD:
              th(this, e);
              break;
            case x.IN_HEAD_NO_SCRIPT:
              tf(this, e);
              break;
            case x.AFTER_HEAD:
              tm(this, e);
              break;
            case x.IN_BODY:
            case x.IN_TABLE:
            case x.IN_CAPTION:
            case x.IN_COLUMN_GROUP:
            case x.IN_TABLE_BODY:
            case x.IN_ROW:
            case x.IN_CELL:
            case x.IN_SELECT:
            case x.IN_SELECT_IN_TABLE:
              tk(this, e);
              break;
            case x.TEXT:
              this._err(e, A.eofInElementThatCanContainOnlyText),
                this.openElements.pop(),
                (this.insertionMode = this.originalInsertionMode),
                this.onEof(e);
              break;
            case x.IN_TABLE_TEXT:
              tx(this, e);
              break;
            case x.IN_TEMPLATE:
              tY(this, e);
              break;
            case x.AFTER_BODY:
            case x.IN_FRAMESET:
            case x.AFTER_FRAMESET:
            case x.AFTER_AFTER_BODY:
            case x.AFTER_AFTER_FRAMESET:
              ts(this, e);
          }
        }
        onWhitespaceCharacter(e) {
          if (
            this.skipNextNewLine &&
            ((this.skipNextNewLine = !1), e.chars.charCodeAt(0) === T.LINE_FEED)
          ) {
            if (1 === e.chars.length) return;
            e.chars = e.chars.substr(1);
          }
          if (this.tokenizer.inForeignNode) {
            this._insertCharacters(e);
            return;
          }
          switch (this.insertionMode) {
            case x.IN_HEAD:
            case x.IN_HEAD_NO_SCRIPT:
            case x.AFTER_HEAD:
            case x.TEXT:
            case x.IN_COLUMN_GROUP:
            case x.IN_SELECT:
            case x.IN_SELECT_IN_TABLE:
            case x.IN_FRAMESET:
            case x.AFTER_FRAMESET:
              this._insertCharacters(e);
              break;
            case x.IN_BODY:
            case x.IN_CAPTION:
            case x.IN_CELL:
            case x.IN_TEMPLATE:
            case x.AFTER_BODY:
            case x.AFTER_AFTER_BODY:
            case x.AFTER_AFTER_FRAMESET:
              tE(this, e);
              break;
            case x.IN_TABLE:
            case x.IN_TABLE_BODY:
            case x.IN_ROW:
              tN(this, e);
              break;
            case x.IN_TABLE_TEXT:
              tR(this, e);
          }
        }
      }
      function ti(e, t) {
        for (let r = 0; r < 8; r++) {
          let r = (function (e, t) {
            let r =
              e.activeFormattingElements.getElementEntryInScopeWithTagName(
                t.tagName
              );
            return (
              r
                ? e.openElements.contains(r.element)
                  ? e.openElements.hasInScope(t.tagID) || (r = null)
                  : (e.activeFormattingElements.removeEntry(r), (r = null))
                : tS(e, t),
              r
            );
          })(e, t);
          if (!r) break;
          let n = (function (e, t) {
            let r = null,
              n = e.openElements.stackTop;
            for (; n >= 0; n--) {
              let a = e.openElements.items[n];
              if (a === t.element) break;
              e._isSpecialElement(a, e.openElements.tagIDs[n]) && (r = a);
            }
            return (
              r ||
                (e.openElements.shortenToLength(n < 0 ? 0 : n),
                e.activeFormattingElements.removeEntry(t)),
              r
            );
          })(e, r);
          if (!n) break;
          e.activeFormattingElements.bookmark = r;
          let a = (function (e, t, r) {
              let n = t,
                a = e.openElements.getCommonAncestor(t);
              for (let i = 0, o = a; o !== r; i++, o = a) {
                a = e.openElements.getCommonAncestor(o);
                let r = e.activeFormattingElements.getElementEntry(o),
                  s = r && i >= 3;
                !r || s
                  ? (s && e.activeFormattingElements.removeEntry(r),
                    e.openElements.remove(o))
                  : ((o = (function (e, t) {
                      let r = e.treeAdapter.getNamespaceURI(t.element),
                        n = e.treeAdapter.createElement(
                          t.token.tagName,
                          r,
                          t.token.attrs
                        );
                      return (
                        e.openElements.replace(t.element, n), (t.element = n), n
                      );
                    })(e, r)),
                    n === t && (e.activeFormattingElements.bookmark = r),
                    e.treeAdapter.detachNode(n),
                    e.treeAdapter.appendChild(o, n),
                    (n = o));
              }
              return n;
            })(e, n, r.element),
            i = e.openElements.getCommonAncestor(r.element);
          e.treeAdapter.detachNode(a),
            i &&
              (function (e, t, r) {
                let n = eS(e.treeAdapter.getTagName(t));
                if (e._isElementCausesFosterParenting(n))
                  e._fosterParentElement(r);
                else {
                  let a = e.treeAdapter.getNamespaceURI(t);
                  n === O.TEMPLATE &&
                    a === k.HTML &&
                    (t = e.treeAdapter.getTemplateContent(t)),
                    e.treeAdapter.appendChild(t, r);
                }
              })(e, i, a),
            (function (e, t, r) {
              let n = e.treeAdapter.getNamespaceURI(r.element),
                { token: a } = r,
                i = e.treeAdapter.createElement(a.tagName, n, a.attrs);
              e._adoptNodes(t, i),
                e.treeAdapter.appendChild(t, i),
                e.activeFormattingElements.insertElementAfterBookmark(i, a),
                e.activeFormattingElements.removeEntry(r),
                e.openElements.remove(r.element),
                e.openElements.insertAfter(t, i, a.tagID);
            })(e, n, r);
        }
      }
      function to(e, t) {
        e._appendCommentNode(t, e.openElements.currentTmplContentOrNode);
      }
      function ts(e, t) {
        if (((e.stopped = !0), t.location)) {
          let r = e.fragmentContext ? 0 : 2;
          for (let n = e.openElements.stackTop; n >= r; n--)
            e._setEndLocation(e.openElements.items[n], t);
          if (!e.fragmentContext && e.openElements.stackTop >= 0) {
            let r = e.openElements.items[0],
              n = e.treeAdapter.getNodeSourceCodeLocation(r);
            if (
              n &&
              !n.endTag &&
              (e._setEndLocation(r, t), e.openElements.stackTop >= 1)
            ) {
              let r = e.openElements.items[1],
                n = e.treeAdapter.getNodeSourceCodeLocation(r);
              n && !n.endTag && e._setEndLocation(r, t);
            }
          }
        }
      }
      function tl(e, t) {
        e._err(t, A.missingDoctype, !0),
          e.treeAdapter.setDocumentMode(e.document, I.QUIRKS),
          (e.insertionMode = x.BEFORE_HTML),
          e._processToken(t);
      }
      function tc(e, t) {
        e._insertFakeRootElement(),
          (e.insertionMode = x.BEFORE_HEAD),
          e._processToken(t);
      }
      function tu(e, t) {
        e._insertFakeElement(v.HEAD, O.HEAD),
          (e.headElement = e.openElements.current),
          (e.insertionMode = x.IN_HEAD),
          e._processToken(t);
      }
      function tp(e, t) {
        switch (t.tagID) {
          case O.HTML:
            t_(e, t);
            break;
          case O.BASE:
          case O.BASEFONT:
          case O.BGSOUND:
          case O.LINK:
          case O.META:
            e._appendElement(t, k.HTML), (t.ackSelfClosing = !0);
            break;
          case O.TITLE:
            e._switchToTextParsing(t, eI.RCDATA);
            break;
          case O.NOSCRIPT:
            e.options.scriptingEnabled
              ? e._switchToTextParsing(t, eI.RAWTEXT)
              : (e._insertElement(t, k.HTML),
                (e.insertionMode = x.IN_HEAD_NO_SCRIPT));
            break;
          case O.NOFRAMES:
          case O.STYLE:
            e._switchToTextParsing(t, eI.RAWTEXT);
            break;
          case O.SCRIPT:
            e._switchToTextParsing(t, eI.SCRIPT_DATA);
            break;
          case O.TEMPLATE:
            e._insertTemplate(t),
              e.activeFormattingElements.insertMarker(),
              (e.framesetOk = !1),
              (e.insertionMode = x.IN_TEMPLATE),
              e.tmplInsertionModeStack.unshift(x.IN_TEMPLATE);
            break;
          case O.HEAD:
            e._err(t, A.misplacedStartTagForHeadElement);
            break;
          default:
            th(e, t);
        }
      }
      function td(e, t) {
        e.openElements.tmplCount > 0
          ? (e.openElements.generateImpliedEndTagsThoroughly(),
            e.openElements.currentTagId !== O.TEMPLATE &&
              e._err(t, A.closingOfElementWithOpenChildElements),
            e.openElements.popUntilTagNamePopped(O.TEMPLATE),
            e.activeFormattingElements.clearToLastMarker(),
            e.tmplInsertionModeStack.shift(),
            e._resetInsertionMode())
          : e._err(t, A.endTagWithoutMatchingOpenElement);
      }
      function th(e, t) {
        e.openElements.pop(),
          (e.insertionMode = x.AFTER_HEAD),
          e._processToken(t);
      }
      function tf(e, t) {
        let r =
          t.type === b.EOF
            ? A.openElementsLeftAfterEof
            : A.disallowedContentInNoscriptInHead;
        e._err(t, r),
          e.openElements.pop(),
          (e.insertionMode = x.IN_HEAD),
          e._processToken(t);
      }
      function tm(e, t) {
        e._insertFakeElement(v.BODY, O.BODY),
          (e.insertionMode = x.IN_BODY),
          tg(e, t);
      }
      function tg(e, t) {
        switch (t.type) {
          case b.CHARACTER:
            tT(e, t);
            break;
          case b.WHITESPACE_CHARACTER:
            tE(e, t);
            break;
          case b.COMMENT:
            to(e, t);
            break;
          case b.START_TAG:
            t_(e, t);
            break;
          case b.END_TAG:
            tC(e, t);
            break;
          case b.EOF:
            tk(e, t);
        }
      }
      function tE(e, t) {
        e._reconstructActiveFormattingElements(), e._insertCharacters(t);
      }
      function tT(e, t) {
        e._reconstructActiveFormattingElements(),
          e._insertCharacters(t),
          (e.framesetOk = !1);
      }
      function tA(e, t) {
        e._reconstructActiveFormattingElements(),
          e._appendElement(t, k.HTML),
          (e.framesetOk = !1),
          (t.ackSelfClosing = !0);
      }
      function tb(e) {
        let t = em(e, N.TYPE);
        return null != t && "hidden" === t.toLowerCase();
      }
      function tD(e, t) {
        e._switchToTextParsing(t, eI.RAWTEXT);
      }
      function ty(e, t) {
        e._reconstructActiveFormattingElements(), e._insertElement(t, k.HTML);
      }
      function t_(e, t) {
        switch (t.tagID) {
          case O.I:
          case O.S:
          case O.B:
          case O.U:
          case O.EM:
          case O.TT:
          case O.BIG:
          case O.CODE:
          case O.FONT:
          case O.SMALL:
          case O.STRIKE:
          case O.STRONG:
            e._reconstructActiveFormattingElements(),
              e._insertElement(t, k.HTML),
              e.activeFormattingElements.pushElement(e.openElements.current, t);
            break;
          case O.A:
            !(function (e, t) {
              let r =
                e.activeFormattingElements.getElementEntryInScopeWithTagName(
                  v.A
                );
              r &&
                (ti(e, t),
                e.openElements.remove(r.element),
                e.activeFormattingElements.removeEntry(r)),
                e._reconstructActiveFormattingElements(),
                e._insertElement(t, k.HTML),
                e.activeFormattingElements.pushElement(
                  e.openElements.current,
                  t
                );
            })(e, t);
            break;
          case O.H1:
          case O.H2:
          case O.H3:
          case O.H4:
          case O.H5:
          case O.H6:
            e.openElements.hasInButtonScope(O.P) && e._closePElement(),
              eN.has(e.openElements.currentTagId) && e.openElements.pop(),
              e._insertElement(t, k.HTML);
            break;
          case O.P:
          case O.DL:
          case O.OL:
          case O.UL:
          case O.DIV:
          case O.DIR:
          case O.NAV:
          case O.MAIN:
          case O.MENU:
          case O.ASIDE:
          case O.CENTER:
          case O.FIGURE:
          case O.FOOTER:
          case O.HEADER:
          case O.HGROUP:
          case O.DIALOG:
          case O.DETAILS:
          case O.ADDRESS:
          case O.ARTICLE:
          case O.SEARCH:
          case O.SECTION:
          case O.SUMMARY:
          case O.FIELDSET:
          case O.BLOCKQUOTE:
          case O.FIGCAPTION:
            e.openElements.hasInButtonScope(O.P) && e._closePElement(),
              e._insertElement(t, k.HTML);
            break;
          case O.LI:
          case O.DD:
          case O.DT:
            !(function (e, t) {
              e.framesetOk = !1;
              let r = t.tagID;
              for (let t = e.openElements.stackTop; t >= 0; t--) {
                let n = e.openElements.tagIDs[t];
                if (
                  (r === O.LI && n === O.LI) ||
                  ((r === O.DD || r === O.DT) && (n === O.DD || n === O.DT))
                ) {
                  e.openElements.generateImpliedEndTagsWithExclusion(n),
                    e.openElements.popUntilTagNamePopped(n);
                  break;
                }
                if (
                  n !== O.ADDRESS &&
                  n !== O.DIV &&
                  n !== O.P &&
                  e._isSpecialElement(e.openElements.items[t], n)
                )
                  break;
              }
              e.openElements.hasInButtonScope(O.P) && e._closePElement(),
                e._insertElement(t, k.HTML);
            })(e, t);
            break;
          case O.BR:
          case O.IMG:
          case O.WBR:
          case O.AREA:
          case O.EMBED:
          case O.KEYGEN:
            tA(e, t);
            break;
          case O.HR:
            e.openElements.hasInButtonScope(O.P) && e._closePElement(),
              e._appendElement(t, k.HTML),
              (e.framesetOk = !1),
              (t.ackSelfClosing = !0);
            break;
          case O.RB:
          case O.RTC:
            e.openElements.hasInScope(O.RUBY) &&
              e.openElements.generateImpliedEndTags(),
              e._insertElement(t, k.HTML);
            break;
          case O.RT:
          case O.RP:
            e.openElements.hasInScope(O.RUBY) &&
              e.openElements.generateImpliedEndTagsWithExclusion(O.RTC),
              e._insertElement(t, k.HTML);
            break;
          case O.PRE:
          case O.LISTING:
            e.openElements.hasInButtonScope(O.P) && e._closePElement(),
              e._insertElement(t, k.HTML),
              (e.skipNextNewLine = !0),
              (e.framesetOk = !1);
            break;
          case O.XMP:
            e.openElements.hasInButtonScope(O.P) && e._closePElement(),
              e._reconstructActiveFormattingElements(),
              (e.framesetOk = !1),
              e._switchToTextParsing(t, eI.RAWTEXT);
            break;
          case O.SVG:
            e._reconstructActiveFormattingElements(),
              e7(t),
              te(t),
              t.selfClosing
                ? e._appendElement(t, k.SVG)
                : e._insertElement(t, k.SVG),
              (t.ackSelfClosing = !0);
            break;
          case O.HTML:
            0 === e.openElements.tmplCount &&
              e.treeAdapter.adoptAttributes(e.openElements.items[0], t.attrs);
            break;
          case O.BASE:
          case O.LINK:
          case O.META:
          case O.STYLE:
          case O.TITLE:
          case O.SCRIPT:
          case O.BGSOUND:
          case O.BASEFONT:
          case O.TEMPLATE:
            tp(e, t);
            break;
          case O.BODY:
            !(function (e, t) {
              let r = e.openElements.tryPeekProperlyNestedBodyElement();
              r &&
                0 === e.openElements.tmplCount &&
                ((e.framesetOk = !1),
                e.treeAdapter.adoptAttributes(r, t.attrs));
            })(e, t);
            break;
          case O.FORM:
            !(function (e, t) {
              let r = e.openElements.tmplCount > 0;
              (e.formElement && !r) ||
                (e.openElements.hasInButtonScope(O.P) && e._closePElement(),
                e._insertElement(t, k.HTML),
                r || (e.formElement = e.openElements.current));
            })(e, t);
            break;
          case O.NOBR:
            e._reconstructActiveFormattingElements(),
              e.openElements.hasInScope(O.NOBR) &&
                (ti(e, t), e._reconstructActiveFormattingElements()),
              e._insertElement(t, k.HTML),
              e.activeFormattingElements.pushElement(e.openElements.current, t);
            break;
          case O.MATH:
            e._reconstructActiveFormattingElements(),
              e9(t),
              te(t),
              t.selfClosing
                ? e._appendElement(t, k.MATHML)
                : e._insertElement(t, k.MATHML),
              (t.ackSelfClosing = !0);
            break;
          case O.TABLE:
            e.treeAdapter.getDocumentMode(e.document) !== I.QUIRKS &&
              e.openElements.hasInButtonScope(O.P) &&
              e._closePElement(),
              e._insertElement(t, k.HTML),
              (e.framesetOk = !1),
              (e.insertionMode = x.IN_TABLE);
            break;
          case O.INPUT:
            e._reconstructActiveFormattingElements(),
              e._appendElement(t, k.HTML),
              tb(t) || (e.framesetOk = !1),
              (t.ackSelfClosing = !0);
            break;
          case O.PARAM:
          case O.TRACK:
          case O.SOURCE:
            e._appendElement(t, k.HTML), (t.ackSelfClosing = !0);
            break;
          case O.IMAGE:
            (t.tagName = v.IMG), (t.tagID = O.IMG), tA(e, t);
            break;
          case O.BUTTON:
            e.openElements.hasInScope(O.BUTTON) &&
              (e.openElements.generateImpliedEndTags(),
              e.openElements.popUntilTagNamePopped(O.BUTTON)),
              e._reconstructActiveFormattingElements(),
              e._insertElement(t, k.HTML),
              (e.framesetOk = !1);
            break;
          case O.APPLET:
          case O.OBJECT:
          case O.MARQUEE:
            e._reconstructActiveFormattingElements(),
              e._insertElement(t, k.HTML),
              e.activeFormattingElements.insertMarker(),
              (e.framesetOk = !1);
            break;
          case O.IFRAME:
            (e.framesetOk = !1), e._switchToTextParsing(t, eI.RAWTEXT);
            break;
          case O.SELECT:
            e._reconstructActiveFormattingElements(),
              e._insertElement(t, k.HTML),
              (e.framesetOk = !1),
              (e.insertionMode =
                e.insertionMode === x.IN_TABLE ||
                e.insertionMode === x.IN_CAPTION ||
                e.insertionMode === x.IN_TABLE_BODY ||
                e.insertionMode === x.IN_ROW ||
                e.insertionMode === x.IN_CELL
                  ? x.IN_SELECT_IN_TABLE
                  : x.IN_SELECT);
            break;
          case O.OPTION:
          case O.OPTGROUP:
            e.openElements.currentTagId === O.OPTION && e.openElements.pop(),
              e._reconstructActiveFormattingElements(),
              e._insertElement(t, k.HTML);
            break;
          case O.NOEMBED:
          case O.NOFRAMES:
            tD(e, t);
            break;
          case O.FRAMESET:
            !(function (e, t) {
              let r = e.openElements.tryPeekProperlyNestedBodyElement();
              e.framesetOk &&
                r &&
                (e.treeAdapter.detachNode(r),
                e.openElements.popAllUpToHtmlElement(),
                e._insertElement(t, k.HTML),
                (e.insertionMode = x.IN_FRAMESET));
            })(e, t);
            break;
          case O.TEXTAREA:
            e._insertElement(t, k.HTML),
              (e.skipNextNewLine = !0),
              (e.tokenizer.state = eI.RCDATA),
              (e.originalInsertionMode = e.insertionMode),
              (e.framesetOk = !1),
              (e.insertionMode = x.TEXT);
            break;
          case O.NOSCRIPT:
            e.options.scriptingEnabled ? tD(e, t) : ty(e, t);
            break;
          case O.PLAINTEXT:
            e.openElements.hasInButtonScope(O.P) && e._closePElement(),
              e._insertElement(t, k.HTML),
              (e.tokenizer.state = eI.PLAINTEXT);
            break;
          case O.COL:
          case O.TH:
          case O.TD:
          case O.TR:
          case O.HEAD:
          case O.FRAME:
          case O.TBODY:
          case O.TFOOT:
          case O.THEAD:
          case O.CAPTION:
          case O.COLGROUP:
            break;
          default:
            ty(e, t);
        }
      }
      function tS(e, t) {
        let r = t.tagName,
          n = t.tagID;
        for (let t = e.openElements.stackTop; t > 0; t--) {
          let a = e.openElements.items[t],
            i = e.openElements.tagIDs[t];
          if (
            n === i &&
            (n !== O.UNKNOWN || e.treeAdapter.getTagName(a) === r)
          ) {
            e.openElements.generateImpliedEndTagsWithExclusion(n),
              e.openElements.stackTop >= t && e.openElements.shortenToLength(t);
            break;
          }
          if (e._isSpecialElement(a, i)) break;
        }
      }
      function tC(e, t) {
        switch (t.tagID) {
          case O.A:
          case O.B:
          case O.I:
          case O.S:
          case O.U:
          case O.EM:
          case O.TT:
          case O.BIG:
          case O.CODE:
          case O.FONT:
          case O.NOBR:
          case O.SMALL:
          case O.STRIKE:
          case O.STRONG:
            ti(e, t);
            break;
          case O.P:
            e.openElements.hasInButtonScope(O.P) ||
              e._insertFakeElement(v.P, O.P),
              e._closePElement();
            break;
          case O.DL:
          case O.UL:
          case O.OL:
          case O.DIR:
          case O.DIV:
          case O.NAV:
          case O.PRE:
          case O.MAIN:
          case O.MENU:
          case O.ASIDE:
          case O.BUTTON:
          case O.CENTER:
          case O.FIGURE:
          case O.FOOTER:
          case O.HEADER:
          case O.HGROUP:
          case O.DIALOG:
          case O.ADDRESS:
          case O.ARTICLE:
          case O.DETAILS:
          case O.SEARCH:
          case O.SECTION:
          case O.SUMMARY:
          case O.LISTING:
          case O.FIELDSET:
          case O.BLOCKQUOTE:
          case O.FIGCAPTION:
            !(function (e, t) {
              let r = t.tagID;
              e.openElements.hasInScope(r) &&
                (e.openElements.generateImpliedEndTags(),
                e.openElements.popUntilTagNamePopped(r));
            })(e, t);
            break;
          case O.LI:
            e.openElements.hasInListItemScope(O.LI) &&
              (e.openElements.generateImpliedEndTagsWithExclusion(O.LI),
              e.openElements.popUntilTagNamePopped(O.LI));
            break;
          case O.DD:
          case O.DT:
            !(function (e, t) {
              let r = t.tagID;
              e.openElements.hasInScope(r) &&
                (e.openElements.generateImpliedEndTagsWithExclusion(r),
                e.openElements.popUntilTagNamePopped(r));
            })(e, t);
            break;
          case O.H1:
          case O.H2:
          case O.H3:
          case O.H4:
          case O.H5:
          case O.H6:
            e.openElements.hasNumberedHeaderInScope() &&
              (e.openElements.generateImpliedEndTags(),
              e.openElements.popUntilNumberedHeaderPopped());
            break;
          case O.BR:
            e._reconstructActiveFormattingElements(),
              e._insertFakeElement(v.BR, O.BR),
              e.openElements.pop(),
              (e.framesetOk = !1);
            break;
          case O.BODY:
            !(function (e, t) {
              if (
                e.openElements.hasInScope(O.BODY) &&
                ((e.insertionMode = x.AFTER_BODY),
                e.options.sourceCodeLocationInfo)
              ) {
                let r = e.openElements.tryPeekProperlyNestedBodyElement();
                r && e._setEndLocation(r, t);
              }
            })(e, t);
            break;
          case O.HTML:
            e.openElements.hasInScope(O.BODY) &&
              ((e.insertionMode = x.AFTER_BODY), tV(e, t));
            break;
          case O.FORM:
            !(function (e) {
              let t = e.openElements.tmplCount > 0,
                { formElement: r } = e;
              t || (e.formElement = null),
                (r || t) &&
                  e.openElements.hasInScope(O.FORM) &&
                  (e.openElements.generateImpliedEndTags(),
                  t
                    ? e.openElements.popUntilTagNamePopped(O.FORM)
                    : r && e.openElements.remove(r));
            })(e);
            break;
          case O.APPLET:
          case O.OBJECT:
          case O.MARQUEE:
            !(function (e, t) {
              let r = t.tagID;
              e.openElements.hasInScope(r) &&
                (e.openElements.generateImpliedEndTags(),
                e.openElements.popUntilTagNamePopped(r),
                e.activeFormattingElements.clearToLastMarker());
            })(e, t);
            break;
          case O.TEMPLATE:
            td(e, t);
            break;
          default:
            tS(e, t);
        }
      }
      function tk(e, t) {
        e.tmplInsertionModeStack.length > 0 ? tY(e, t) : ts(e, t);
      }
      function tN(e, t) {
        if (tr.has(e.openElements.currentTagId))
          switch (
            ((e.pendingCharacterTokens.length = 0),
            (e.hasNonWhitespacePendingCharacterToken = !1),
            (e.originalInsertionMode = e.insertionMode),
            (e.insertionMode = x.IN_TABLE_TEXT),
            t.type)
          ) {
            case b.CHARACTER:
              tL(e, t);
              break;
            case b.WHITESPACE_CHARACTER:
              tR(e, t);
          }
        else tO(e, t);
      }
      function tI(e, t) {
        switch (t.tagID) {
          case O.TD:
          case O.TH:
          case O.TR:
            e.openElements.clearBackToTableContext(),
              e._insertFakeElement(v.TBODY, O.TBODY),
              (e.insertionMode = x.IN_TABLE_BODY),
              tB(e, t);
            break;
          case O.STYLE:
          case O.SCRIPT:
          case O.TEMPLATE:
            tp(e, t);
            break;
          case O.COL:
            e.openElements.clearBackToTableContext(),
              e._insertFakeElement(v.COLGROUP, O.COLGROUP),
              (e.insertionMode = x.IN_COLUMN_GROUP),
              tP(e, t);
            break;
          case O.FORM:
            e.formElement ||
              0 !== e.openElements.tmplCount ||
              (e._insertElement(t, k.HTML),
              (e.formElement = e.openElements.current),
              e.openElements.pop());
            break;
          case O.TABLE:
            e.openElements.hasInTableScope(O.TABLE) &&
              (e.openElements.popUntilTagNamePopped(O.TABLE),
              e._resetInsertionMode(),
              e._processStartTag(t));
            break;
          case O.TBODY:
          case O.TFOOT:
          case O.THEAD:
            e.openElements.clearBackToTableContext(),
              e._insertElement(t, k.HTML),
              (e.insertionMode = x.IN_TABLE_BODY);
            break;
          case O.INPUT:
            tb(t) ? e._appendElement(t, k.HTML) : tO(e, t),
              (t.ackSelfClosing = !0);
            break;
          case O.CAPTION:
            e.openElements.clearBackToTableContext(),
              e.activeFormattingElements.insertMarker(),
              e._insertElement(t, k.HTML),
              (e.insertionMode = x.IN_CAPTION);
            break;
          case O.COLGROUP:
            e.openElements.clearBackToTableContext(),
              e._insertElement(t, k.HTML),
              (e.insertionMode = x.IN_COLUMN_GROUP);
            break;
          default:
            tO(e, t);
        }
      }
      function tv(e, t) {
        switch (t.tagID) {
          case O.TABLE:
            e.openElements.hasInTableScope(O.TABLE) &&
              (e.openElements.popUntilTagNamePopped(O.TABLE),
              e._resetInsertionMode());
            break;
          case O.TEMPLATE:
            td(e, t);
            break;
          case O.BODY:
          case O.CAPTION:
          case O.COL:
          case O.COLGROUP:
          case O.HTML:
          case O.TBODY:
          case O.TD:
          case O.TFOOT:
          case O.TH:
          case O.THEAD:
          case O.TR:
            break;
          default:
            tO(e, t);
        }
      }
      function tO(e, t) {
        let r = e.fosterParentingEnabled;
        (e.fosterParentingEnabled = !0),
          tg(e, t),
          (e.fosterParentingEnabled = r);
      }
      function tR(e, t) {
        e.pendingCharacterTokens.push(t);
      }
      function tL(e, t) {
        e.pendingCharacterTokens.push(t),
          (e.hasNonWhitespacePendingCharacterToken = !0);
      }
      function tx(e, t) {
        let r = 0;
        if (e.hasNonWhitespacePendingCharacterToken)
          for (; r < e.pendingCharacterTokens.length; r++)
            tO(e, e.pendingCharacterTokens[r]);
        else
          for (; r < e.pendingCharacterTokens.length; r++)
            e._insertCharacters(e.pendingCharacterTokens[r]);
        (e.insertionMode = e.originalInsertionMode), e._processToken(t);
      }
      let tw = new Set([
        O.CAPTION,
        O.COL,
        O.COLGROUP,
        O.TBODY,
        O.TD,
        O.TFOOT,
        O.TH,
        O.THEAD,
        O.TR,
      ]);
      function tP(e, t) {
        switch (t.tagID) {
          case O.HTML:
            t_(e, t);
            break;
          case O.COL:
            e._appendElement(t, k.HTML), (t.ackSelfClosing = !0);
            break;
          case O.TEMPLATE:
            tp(e, t);
            break;
          default:
            tM(e, t);
        }
      }
      function tM(e, t) {
        e.openElements.currentTagId === O.COLGROUP &&
          (e.openElements.pop(),
          (e.insertionMode = x.IN_TABLE),
          e._processToken(t));
      }
      function tB(e, t) {
        switch (t.tagID) {
          case O.TR:
            e.openElements.clearBackToTableBodyContext(),
              e._insertElement(t, k.HTML),
              (e.insertionMode = x.IN_ROW);
            break;
          case O.TH:
          case O.TD:
            e.openElements.clearBackToTableBodyContext(),
              e._insertFakeElement(v.TR, O.TR),
              (e.insertionMode = x.IN_ROW),
              tU(e, t);
            break;
          case O.CAPTION:
          case O.COL:
          case O.COLGROUP:
          case O.TBODY:
          case O.TFOOT:
          case O.THEAD:
            e.openElements.hasTableBodyContextInTableScope() &&
              (e.openElements.clearBackToTableBodyContext(),
              e.openElements.pop(),
              (e.insertionMode = x.IN_TABLE),
              tI(e, t));
            break;
          default:
            tI(e, t);
        }
      }
      function tF(e, t) {
        let r = t.tagID;
        switch (t.tagID) {
          case O.TBODY:
          case O.TFOOT:
          case O.THEAD:
            e.openElements.hasInTableScope(r) &&
              (e.openElements.clearBackToTableBodyContext(),
              e.openElements.pop(),
              (e.insertionMode = x.IN_TABLE));
            break;
          case O.TABLE:
            e.openElements.hasTableBodyContextInTableScope() &&
              (e.openElements.clearBackToTableBodyContext(),
              e.openElements.pop(),
              (e.insertionMode = x.IN_TABLE),
              tv(e, t));
            break;
          case O.BODY:
          case O.CAPTION:
          case O.COL:
          case O.COLGROUP:
          case O.HTML:
          case O.TD:
          case O.TH:
          case O.TR:
            break;
          default:
            tv(e, t);
        }
      }
      function tU(e, t) {
        switch (t.tagID) {
          case O.TH:
          case O.TD:
            e.openElements.clearBackToTableRowContext(),
              e._insertElement(t, k.HTML),
              (e.insertionMode = x.IN_CELL),
              e.activeFormattingElements.insertMarker();
            break;
          case O.CAPTION:
          case O.COL:
          case O.COLGROUP:
          case O.TBODY:
          case O.TFOOT:
          case O.THEAD:
          case O.TR:
            e.openElements.hasInTableScope(O.TR) &&
              (e.openElements.clearBackToTableRowContext(),
              e.openElements.pop(),
              (e.insertionMode = x.IN_TABLE_BODY),
              tB(e, t));
            break;
          default:
            tI(e, t);
        }
      }
      function tH(e, t) {
        switch (t.tagID) {
          case O.TR:
            e.openElements.hasInTableScope(O.TR) &&
              (e.openElements.clearBackToTableRowContext(),
              e.openElements.pop(),
              (e.insertionMode = x.IN_TABLE_BODY));
            break;
          case O.TABLE:
            e.openElements.hasInTableScope(O.TR) &&
              (e.openElements.clearBackToTableRowContext(),
              e.openElements.pop(),
              (e.insertionMode = x.IN_TABLE_BODY),
              tF(e, t));
            break;
          case O.TBODY:
          case O.TFOOT:
          case O.THEAD:
            (e.openElements.hasInTableScope(t.tagID) ||
              e.openElements.hasInTableScope(O.TR)) &&
              (e.openElements.clearBackToTableRowContext(),
              e.openElements.pop(),
              (e.insertionMode = x.IN_TABLE_BODY),
              tF(e, t));
            break;
          case O.BODY:
          case O.CAPTION:
          case O.COL:
          case O.COLGROUP:
          case O.HTML:
          case O.TD:
          case O.TH:
            break;
          default:
            tv(e, t);
        }
      }
      function tq(e, t) {
        switch (t.tagID) {
          case O.HTML:
            t_(e, t);
            break;
          case O.OPTION:
            e.openElements.currentTagId === O.OPTION && e.openElements.pop(),
              e._insertElement(t, k.HTML);
            break;
          case O.OPTGROUP:
            e.openElements.currentTagId === O.OPTION && e.openElements.pop(),
              e.openElements.currentTagId === O.OPTGROUP &&
                e.openElements.pop(),
              e._insertElement(t, k.HTML);
            break;
          case O.HR:
            e.openElements.currentTagId === O.OPTION && e.openElements.pop(),
              e.openElements.currentTagId === O.OPTGROUP &&
                e.openElements.pop(),
              e._appendElement(t, k.HTML),
              (t.ackSelfClosing = !0);
            break;
          case O.INPUT:
          case O.KEYGEN:
          case O.TEXTAREA:
          case O.SELECT:
            e.openElements.hasInSelectScope(O.SELECT) &&
              (e.openElements.popUntilTagNamePopped(O.SELECT),
              e._resetInsertionMode(),
              t.tagID !== O.SELECT && e._processStartTag(t));
            break;
          case O.SCRIPT:
          case O.TEMPLATE:
            tp(e, t);
        }
      }
      function tG(e, t) {
        switch (t.tagID) {
          case O.OPTGROUP:
            e.openElements.stackTop > 0 &&
              e.openElements.currentTagId === O.OPTION &&
              e.openElements.tagIDs[e.openElements.stackTop - 1] ===
                O.OPTGROUP &&
              e.openElements.pop(),
              e.openElements.currentTagId === O.OPTGROUP &&
                e.openElements.pop();
            break;
          case O.OPTION:
            e.openElements.currentTagId === O.OPTION && e.openElements.pop();
            break;
          case O.SELECT:
            e.openElements.hasInSelectScope(O.SELECT) &&
              (e.openElements.popUntilTagNamePopped(O.SELECT),
              e._resetInsertionMode());
            break;
          case O.TEMPLATE:
            td(e, t);
        }
      }
      function tY(e, t) {
        e.openElements.tmplCount > 0
          ? (e.openElements.popUntilTagNamePopped(O.TEMPLATE),
            e.activeFormattingElements.clearToLastMarker(),
            e.tmplInsertionModeStack.shift(),
            e._resetInsertionMode(),
            e.onEof(t))
          : ts(e, t);
      }
      function tV(e, t) {
        var r;
        if (t.tagID === O.HTML) {
          if (
            (e.fragmentContext || (e.insertionMode = x.AFTER_AFTER_BODY),
            e.options.sourceCodeLocationInfo &&
              e.openElements.tagIDs[0] === O.HTML)
          ) {
            e._setEndLocation(e.openElements.items[0], t);
            let n = e.openElements.items[1];
            !n ||
              (null === (r = e.treeAdapter.getNodeSourceCodeLocation(n)) ||
              void 0 === r
                ? void 0
                : r.endTag) ||
              e._setEndLocation(n, t);
          }
        } else tz(e, t);
      }
      function tz(e, t) {
        (e.insertionMode = x.IN_BODY), tg(e, t);
      }
      function tj(e, t) {
        (e.insertionMode = x.IN_BODY), tg(e, t);
      }
      function tW(e) {
        for (
          ;
          e.treeAdapter.getNamespaceURI(e.openElements.current) !== k.HTML &&
          !e._isIntegrationPoint(
            e.openElements.currentTagId,
            e.openElements.current
          );

        )
          e.openElements.pop();
      }
      let tQ = new Map([
        [34, "&quot;"],
        [38, "&amp;"],
        [39, "&apos;"],
        [60, "&lt;"],
        [62, "&gt;"],
      ]);
      function tK(e, t) {
        return function (r) {
          let n;
          let a = 0,
            i = "";
          for (; (n = e.exec(r)); )
            a !== n.index && (i += r.substring(a, n.index)),
              (i += t.get(n[0].charCodeAt(0))),
              (a = n.index + 1);
          return i + r.substring(a);
        };
      }
      null != String.prototype.codePointAt ||
        ((e, t) =>
          (64512 & e.charCodeAt(t)) == 55296
            ? (e.charCodeAt(t) - 55296) * 1024 +
              e.charCodeAt(t + 1) -
              56320 +
              65536
            : e.charCodeAt(t)),
        tK(/[&<>'"]/g, tQ),
        tK(
          /["&\u00A0]/g,
          new Map([
            [34, "&quot;"],
            [38, "&amp;"],
            [160, "&nbsp;"],
          ])
        ),
        tK(
          /[&<>\u00A0]/g,
          new Map([
            [38, "&amp;"],
            [60, "&lt;"],
            [62, "&gt;"],
            [160, "&nbsp;"],
          ])
        ),
        v.AREA,
        v.BASE,
        v.BASEFONT,
        v.BGSOUND,
        v.BR,
        v.COL,
        v.EMBED,
        v.FRAME,
        v.HR,
        v.IMG,
        v.INPUT,
        v.KEYGEN,
        v.LINK,
        v.META,
        v.PARAM,
        v.SOURCE,
        v.TRACK,
        v.WBR;
      var tX = r(3980),
        t$ = r(7826);
      let tZ =
          /<(\/?)(iframe|noembed|noframes|plaintext|script|style|textarea|title|xmp)(?=[\t\n\f\r />])/gi,
        tJ = new Set([
          "mdxFlowExpression",
          "mdxJsxFlowElement",
          "mdxJsxTextElement",
          "mdxTextExpression",
          "mdxjsEsm",
        ]),
        t0 = { sourceCodeLocationInfo: !0, scriptingEnabled: !1 };
      function t1(e, t) {
        let r = (function (e) {
            let t = "root" === e.type ? e.children[0] : e;
            return !!(
              t &&
              ("doctype" === t.type ||
                ("element" === t.type && "html" === t.tagName.toLowerCase()))
            );
          })(e),
          n = en("type", {
            handlers: {
              root: t5,
              element: t3,
              text: t8,
              comment: t6,
              doctype: t4,
              raw: t9,
            },
            unknown: t7,
          }),
          a = {
            parser: r ? new ta(t0) : ta.getFragmentParser(void 0, t0),
            handle(e) {
              n(e, a);
            },
            stitches: !1,
            options: t || {},
          };
        n(e, a), re(a, (0, tX.Pk)());
        let i = (function (e, t) {
          let r = t || {};
          return $(
            {
              file: r.file || void 0,
              location: !1,
              schema: "svg" === r.space ? M.YP : M.dy,
              verbose: r.verbose || !1,
            },
            e
          );
        })(r ? a.parser.document : a.parser.getFragment(), {
          file: a.options.file,
        });
        return (a.stitches &&
          (0, t$.Vn)(i, "comment", function (e, t, r) {
            if (e.value.stitch && r && void 0 !== t)
              return (r.children[t] = e.value.stitch), t;
          }),
        "root" === i.type &&
          1 === i.children.length &&
          i.children[0].type === e.type)
          ? i.children[0]
          : i;
      }
      function t2(e, t) {
        let r = -1;
        if (e) for (; ++r < e.length; ) t.handle(e[r]);
      }
      function t5(e, t) {
        t2(e.children, t);
      }
      function t3(e, t) {
        (function (e, t) {
          let r = e.tagName.toLowerCase();
          if (t.parser.tokenizer.state === eI.PLAINTEXT) return;
          re(t, (0, tX.Pk)(e));
          let n = t.parser.openElements.current,
            a = "namespaceURI" in n ? n.namespaceURI : Q.html;
          a === Q.html && "svg" === r && (a = Q.svg);
          let i = ei(
              { ...e, children: [] },
              "svg" === { space: a === Q.svg ? "svg" : "html" }.space
                ? M.YP
                : M.dy
            ),
            o = {
              type: b.START_TAG,
              tagName: r,
              tagID: eS(r),
              selfClosing: !1,
              ackSelfClosing: !1,
              attrs: "attrs" in i ? i.attrs : [],
              location: rr(e),
            };
          (t.parser.currentToken = o),
            t.parser._processToken(t.parser.currentToken),
            (t.parser.tokenizer.lastStartTagName = r);
        })(e, t),
          t2(e.children, t),
          (function (e, t) {
            let r = e.tagName.toLowerCase();
            if (
              (!t.parser.tokenizer.inForeignNode && el.includes(r)) ||
              t.parser.tokenizer.state === eI.PLAINTEXT
            )
              return;
            re(t, (0, tX.rb)(e));
            let n = {
              type: b.END_TAG,
              tagName: r,
              tagID: eS(r),
              selfClosing: !1,
              ackSelfClosing: !1,
              attrs: [],
              location: rr(e),
            };
            (t.parser.currentToken = n),
              t.parser._processToken(t.parser.currentToken),
              r === t.parser.tokenizer.lastStartTagName &&
                (t.parser.tokenizer.state === eI.RCDATA ||
                  t.parser.tokenizer.state === eI.RAWTEXT ||
                  t.parser.tokenizer.state === eI.SCRIPT_DATA) &&
                (t.parser.tokenizer.state = eI.DATA);
          })(e, t);
      }
      function t8(e, t) {
        t.parser.tokenizer.state > 4 && (t.parser.tokenizer.state = 0);
        let r = { type: b.CHARACTER, chars: e.value, location: rr(e) };
        re(t, (0, tX.Pk)(e)),
          (t.parser.currentToken = r),
          t.parser._processToken(t.parser.currentToken);
      }
      function t4(e, t) {
        let r = {
          type: b.DOCTYPE,
          name: "html",
          forceQuirks: !1,
          publicId: "",
          systemId: "",
          location: rr(e),
        };
        re(t, (0, tX.Pk)(e)),
          (t.parser.currentToken = r),
          t.parser._processToken(t.parser.currentToken);
      }
      function t6(e, t) {
        let r = e.value,
          n = { type: b.COMMENT, data: r, location: rr(e) };
        re(t, (0, tX.Pk)(e)),
          (t.parser.currentToken = n),
          t.parser._processToken(t.parser.currentToken);
      }
      function t9(e, t) {
        if (
          ((t.parser.tokenizer.preprocessor.html = ""),
          (t.parser.tokenizer.preprocessor.pos = -1),
          (t.parser.tokenizer.preprocessor.lastGapPos = -2),
          (t.parser.tokenizer.preprocessor.gapStack = []),
          (t.parser.tokenizer.preprocessor.skipNextNewLine = !1),
          (t.parser.tokenizer.preprocessor.lastChunkWritten = !1),
          (t.parser.tokenizer.preprocessor.endOfChunkHit = !1),
          (t.parser.tokenizer.preprocessor.isEol = !1),
          rt(t, (0, tX.Pk)(e)),
          t.parser.tokenizer.write(
            t.options.tagfilter ? e.value.replace(tZ, "&lt;$1$2") : e.value,
            !1
          ),
          t.parser.tokenizer._runParsingLoop(),
          72 === t.parser.tokenizer.state || 78 === t.parser.tokenizer.state)
        ) {
          t.parser.tokenizer.preprocessor.lastChunkWritten = !0;
          let e = t.parser.tokenizer._consume();
          t.parser.tokenizer._callState(e);
        }
      }
      function t7(e, t) {
        if (t.options.passThrough && t.options.passThrough.includes(e.type))
          !(function (e, t) {
            t.stitches = !0;
            let r =
              "children" in e
                ? (0, w.ZP)({ ...e, children: [] })
                : (0, w.ZP)(e);
            if ("children" in e && "children" in r) {
              let n = t1({ type: "root", children: e.children }, t.options);
              r.children = n.children;
            }
            t6({ type: "comment", value: { stitch: r } }, t);
          })(e, t);
        else {
          let t = "";
          throw (
            (tJ.has(e.type) &&
              (t =
                ". It looks like you are using MDX nodes with `hast-util-raw` (or `rehype-raw`). If you use this because you are using remark or rehype plugins that inject `'html'` nodes, then please raise an issue with that plugin, as its a bad and slow idea. If you use this because you are using markdown syntax, then you have to configure this utility (or plugin) to pass through these nodes (see `passThrough` in docs), but you can also migrate to use the MDX syntax"),
            Error("Cannot compile `" + e.type + "` node" + t))
          );
        }
      }
      function re(e, t) {
        rt(e, t);
        let r = e.parser.tokenizer.currentCharacterToken;
        r &&
          r.location &&
          ((r.location.endLine = e.parser.tokenizer.preprocessor.line),
          (r.location.endCol = e.parser.tokenizer.preprocessor.col + 1),
          (r.location.endOffset = e.parser.tokenizer.preprocessor.offset + 1),
          (e.parser.currentToken = r),
          e.parser._processToken(e.parser.currentToken)),
          (e.parser.tokenizer.paused = !1),
          (e.parser.tokenizer.inLoop = !1),
          (e.parser.tokenizer.active = !1),
          (e.parser.tokenizer.returnState = eI.DATA),
          (e.parser.tokenizer.charRefCode = -1),
          (e.parser.tokenizer.consumedAfterSnapshot = -1),
          (e.parser.tokenizer.currentLocation = null),
          (e.parser.tokenizer.currentCharacterToken = null),
          (e.parser.tokenizer.currentToken = null),
          (e.parser.tokenizer.currentAttr = { name: "", value: "" });
      }
      function rt(e, t) {
        if (t && void 0 !== t.offset) {
          let r = {
            startLine: t.line,
            startCol: t.column,
            startOffset: t.offset,
            endLine: -1,
            endCol: -1,
            endOffset: -1,
          };
          (e.parser.tokenizer.preprocessor.lineStartPos = -t.column + 1),
            (e.parser.tokenizer.preprocessor.droppedBufferSize = t.offset),
            (e.parser.tokenizer.preprocessor.line = t.line),
            (e.parser.tokenizer.currentLocation = r);
        }
      }
      function rr(e) {
        let t = (0, tX.Pk)(e) || {
            line: void 0,
            column: void 0,
            offset: void 0,
          },
          r = (0, tX.rb)(e) || { line: void 0, column: void 0, offset: void 0 };
        return {
          startLine: t.line,
          startCol: t.column,
          startOffset: t.offset,
          endLine: r.line,
          endCol: r.column,
          endOffset: r.offset,
        };
      }
      function rn(e) {
        return function (t, r) {
          return t1(t, { ...e, file: r });
        };
      }
    },
    342: function (e, t, r) {
      "use strict";
      function n(e) {
        let t = String(e || "").trim();
        return t ? t.split(/[ \t\n\r\f]+/g) : [];
      }
      function a(e) {
        return e.join(" ").trim();
      }
      r.d(t, {
        P: function () {
          return a;
        },
        Q: function () {
          return n;
        },
      });
    },
    3980: function (e, t, r) {
      "use strict";
      r.d(t, {
        FK: function () {
          return o;
        },
        Pk: function () {
          return a;
        },
        rb: function () {
          return n;
        },
      });
      let n = i("end"),
        a = i("start");
      function i(e) {
        return function (t) {
          let r = (t && t.position && t.position[e]) || {};
          if (
            "number" == typeof r.line &&
            r.line > 0 &&
            "number" == typeof r.column &&
            r.column > 0
          )
            return {
              line: r.line,
              column: r.column,
              offset:
                "number" == typeof r.offset && r.offset > -1
                  ? r.offset
                  : void 0,
            };
        };
      }
      function o(e) {
        let t = a(e),
          r = n(e);
        if (t && r) return { start: t, end: r };
      }
    },
    7826: function (e, t, r) {
      "use strict";
      r.d(t, {
        Vn: function () {
          return s;
        },
      });
      let n = function (e) {
        if (null == e) return i;
        if ("function" == typeof e) return a(e);
        if ("object" == typeof e)
          return Array.isArray(e)
            ? (function (e) {
                let t = [],
                  r = -1;
                for (; ++r < e.length; ) t[r] = n(e[r]);
                return a(function (...e) {
                  let r = -1;
                  for (; ++r < t.length; ) if (t[r].apply(this, e)) return !0;
                  return !1;
                });
              })(e)
            : a(function (t) {
                let r;
                for (r in e) if (t[r] !== e[r]) return !1;
                return !0;
              });
        if ("string" == typeof e)
          return a(function (t) {
            return t && t.type === e;
          });
        throw Error("Expected function, string, or object as test");
      };
      function a(e) {
        return function (t, r, n) {
          var a;
          return !!(
            null !== (a = t) &&
            "object" == typeof a &&
            "type" in a &&
            e.call(this, t, "number" == typeof r ? r : void 0, n || void 0)
          );
        };
      }
      function i() {
        return !0;
      }
      let o = [];
      function s(e, t, r, a) {
        let i, s, l;
        "function" == typeof t && "function" != typeof r
          ? ((s = void 0), (l = t), (i = r))
          : ((s = t), (l = r), (i = a)),
          (function (e, t, r, a) {
            let i;
            "function" == typeof t && "function" != typeof r
              ? ((a = r), (r = t))
              : (i = t);
            let s = n(i),
              l = a ? -1 : 1;
            (function e(n, i, c) {
              let u = n && "object" == typeof n ? n : {};
              if ("string" == typeof u.type) {
                let e =
                  "string" == typeof u.tagName
                    ? u.tagName
                    : "string" == typeof u.name
                    ? u.name
                    : void 0;
                Object.defineProperty(p, "name", {
                  value: "node (" + n.type + (e ? "<" + e + ">" : "") + ")",
                });
              }
              return p;
              function p() {
                var u;
                let p,
                  d,
                  h,
                  f = o;
                if (
                  (!t || s(n, i, c[c.length - 1] || void 0)) &&
                  !1 ===
                    (f = Array.isArray((u = r(n, c)))
                      ? u
                      : "number" == typeof u
                      ? [!0, u]
                      : null == u
                      ? o
                      : [u])[0]
                )
                  return f;
                if (
                  "children" in n &&
                  n.children &&
                  n.children &&
                  "skip" !== f[0]
                )
                  for (
                    d = (a ? n.children.length : -1) + l, h = c.concat(n);
                    d > -1 && d < n.children.length;

                  ) {
                    if (!1 === (p = e(n.children[d], d, h)())[0]) return p;
                    d = "number" == typeof p[1] ? p[1] : d + l;
                  }
                return f;
              }
            })(e, void 0, [])();
          })(
            e,
            s,
            function (e, t) {
              let r = t[t.length - 1],
                n = r ? r.children.indexOf(e) : void 0;
              return l(e, n, r);
            },
            i
          );
      }
    },
  },
]);
