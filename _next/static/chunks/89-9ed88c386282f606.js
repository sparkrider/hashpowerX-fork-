(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [89],
  {
    8988: function (e, t) {
      "use strict";
      t.E = function (e, t) {
        return e
          .split(",")
          .map(function (e) {
            var t = (e = e.trim()).match(i),
              s = t[1],
              a = t[2],
              l = t[3] || "",
              o = {};
            return (
              (o.inverse = !!s && "not" === s.toLowerCase()),
              (o.type = a ? a.toLowerCase() : "all"),
              (l = l.match(/\([^\)]+\)/g) || []),
              (o.expressions = l.map(function (e) {
                var t = e.match(r),
                  i = t[1].toLowerCase().match(n);
                return { modifier: i[1], feature: i[2], value: t[2] };
              })),
              o
            );
          })
          .some(function (e) {
            var i = e.inverse,
              r = "all" === e.type || t.type === e.type;
            if ((r && i) || !(r || i)) return !1;
            var n = e.expressions.every(function (e) {
              var i = e.feature,
                r = e.modifier,
                n = e.value,
                s = t[i];
              if (!s) return !1;
              switch (i) {
                case "orientation":
                case "scan":
                  return s.toLowerCase() === n.toLowerCase();
                case "width":
                case "height":
                case "device-width":
                case "device-height":
                  (n = d(n)), (s = d(s));
                  break;
                case "resolution":
                  (n = o(n)), (s = o(s));
                  break;
                case "aspect-ratio":
                case "device-aspect-ratio":
                case "device-pixel-ratio":
                  (n = l(n)), (s = l(s));
                  break;
                case "grid":
                case "color":
                case "color-index":
                case "monochrome":
                  (n = parseInt(n, 10) || 1), (s = parseInt(s, 10) || 0);
              }
              switch (r) {
                case "min":
                  return s >= n;
                case "max":
                  return s <= n;
                default:
                  return s === n;
              }
            });
            return (n && !i) || (!n && i);
          });
      };
      var i = /(?:(only|not)?\s*([^\s\(\)]+)(?:\s*and)?\s*)?(.+)?/i,
        r = /\(\s*([^\s\:\)]+)\s*(?:\:\s*([^\s\)]+))?\s*\)/,
        n = /^(?:(min|max)-)?(.+)/,
        s = /(em|rem|px|cm|mm|in|pt|pc)?$/,
        a = /(dpi|dpcm|dppx)?$/;
      function l(e) {
        var t,
          i = Number(e);
        return i || (i = (t = e.match(/^(\d+)\s*\/\s*(\d+)$/))[1] / t[2]), i;
      }
      function o(e) {
        var t = parseFloat(e);
        switch (String(e).match(a)[1]) {
          case "dpcm":
            return t / 2.54;
          case "dppx":
            return 96 * t;
          default:
            return t;
        }
      }
      function d(e) {
        var t = parseFloat(e);
        switch (String(e).match(s)[1]) {
          case "em":
          case "rem":
            return 16 * t;
          case "cm":
            return (96 * t) / 2.54;
          case "mm":
            return (96 * t) / 2.54 / 10;
          case "in":
            return 96 * t;
          case "pt":
            return 72 * t;
          case "pc":
            return (72 * t) / 12;
          default:
            return t;
        }
      }
    },
    9180: function (e, t, i) {
      "use strict";
      var r = i(8988).E,
        n = "undefined" != typeof window ? window.matchMedia : null;
      function s(e, t, i) {
        var s,
          a = this;
        function l(e) {
          (a.matches = e.matches), (a.media = e.media);
        }
        n && !i && (s = n.call(window, e)),
          s
            ? ((this.matches = s.matches),
              (this.media = s.media),
              s.addListener(l))
            : ((this.matches = r(e, t)), (this.media = e)),
          (this.addListener = function (e) {
            s && s.addListener(e);
          }),
          (this.removeListener = function (e) {
            s && s.removeListener(e);
          }),
          (this.dispose = function () {
            s && s.removeListener(l);
          });
      }
      e.exports = function (e, t, i) {
        return new s(e, t, i);
      };
    },
    1306: function () {},
    9087: function () {},
    889: function () {},
    9008: function (e, t, i) {
      e.exports = i(7828);
    },
    7005: function (e, t, i) {
      var r = i(7294),
        n = r && "object" == typeof r && "default" in r ? r : { default: r };
      !(function (e) {
        if (!e || "undefined" == typeof window) return;
        let t = document.createElement("style");
        t.setAttribute("type", "text/css"),
          (t.innerHTML = e),
          document.head.appendChild(t);
      })(
        '.rfm-marquee-container {\n  overflow-x: hidden;\n  display: flex;\n  flex-direction: row;\n  position: relative;\n  width: var(--width);\n  transform: var(--transform);\n}\n.rfm-marquee-container:hover div {\n  animation-play-state: var(--pause-on-hover);\n}\n.rfm-marquee-container:active div {\n  animation-play-state: var(--pause-on-click);\n}\n\n.rfm-overlay {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n}\n.rfm-overlay::before, .rfm-overlay::after {\n  background: linear-gradient(to right, var(--gradient-color), rgba(255, 255, 255, 0));\n  content: "";\n  height: 100%;\n  position: absolute;\n  width: var(--gradient-width);\n  z-index: 2;\n  pointer-events: none;\n  touch-action: none;\n}\n.rfm-overlay::after {\n  right: 0;\n  top: 0;\n  transform: rotateZ(180deg);\n}\n.rfm-overlay::before {\n  left: 0;\n  top: 0;\n}\n\n.rfm-marquee {\n  flex: 0 0 auto;\n  min-width: var(--min-width);\n  z-index: 1;\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  animation: scroll var(--duration) linear var(--delay) var(--iteration-count);\n  animation-play-state: var(--play);\n  animation-delay: var(--delay);\n  animation-direction: var(--direction);\n}\n@keyframes scroll {\n  0% {\n    transform: translateX(0%);\n  }\n  100% {\n    transform: translateX(-100%);\n  }\n}\n\n.rfm-initial-child-container {\n  flex: 0 0 auto;\n  display: flex;\n  min-width: auto;\n  flex-direction: row;\n  align-items: center;\n}\n\n.rfm-child {\n  transform: var(--transform);\n}'
      );
      let s = r.forwardRef(function (
        {
          style: e = {},
          className: t = "",
          autoFill: i = !1,
          play: s = !0,
          pauseOnHover: a = !1,
          pauseOnClick: l = !1,
          direction: o = "left",
          speed: d = 50,
          delay: c = 0,
          loop: u = 0,
          gradient: h = !1,
          gradientColor: p = "white",
          gradientWidth: f = 200,
          onFinish: m,
          onCycleComplete: g,
          onMount: v,
          children: b,
        },
        w
      ) {
        let [y, x] = r.useState(0),
          [S, E] = r.useState(0),
          [T, M] = r.useState(1),
          [C, k] = r.useState(!1),
          P = r.useRef(null),
          O = w || P,
          _ = r.useRef(null),
          L = r.useCallback(() => {
            if (_.current && O.current) {
              let e = O.current.getBoundingClientRect(),
                t = _.current.getBoundingClientRect(),
                r = e.width,
                n = t.width;
              ("up" === o || "down" === o) && ((r = e.height), (n = t.height)),
                i && r && n ? M(n < r ? Math.ceil(r / n) : 1) : M(1),
                x(r),
                E(n);
            }
          }, [i, O, o]);
        r.useEffect(() => {
          if (C && (L(), _.current && O.current)) {
            let e = new ResizeObserver(() => L());
            return (
              e.observe(O.current),
              e.observe(_.current),
              () => {
                e && e.disconnect();
              }
            );
          }
        }, [L, O, C]),
          r.useEffect(() => {
            L();
          }, [L, b]),
          r.useEffect(() => {
            k(!0);
          }, []),
          r.useEffect(() => {
            "function" == typeof v && v();
          }, []);
        let I = r.useMemo(
            () => (i ? (S * T) / d : S < y ? y / d : S / d),
            [i, y, S, T, d]
          ),
          A = r.useMemo(
            () =>
              Object.assign(Object.assign({}, e), {
                "--pause-on-hover": !s || a ? "paused" : "running",
                "--pause-on-click": !s || (a && !l) || l ? "paused" : "running",
                "--width": "up" === o || "down" === o ? "100vh" : "100%",
                "--transform":
                  "up" === o
                    ? "rotate(-90deg)"
                    : "down" === o
                    ? "rotate(90deg)"
                    : "none",
              }),
            [e, s, a, l, o]
          ),
          z = r.useMemo(
            () => ({
              "--gradient-color": p,
              "--gradient-width": "number" == typeof f ? `${f}px` : f,
            }),
            [p, f]
          ),
          N = r.useMemo(
            () => ({
              "--play": s ? "running" : "paused",
              "--direction": "left" === o ? "normal" : "reverse",
              "--duration": `${I}s`,
              "--delay": `${c}s`,
              "--iteration-count": u ? `${u}` : "infinite",
              "--min-width": i ? "auto" : "100%",
            }),
            [s, o, I, c, u, i]
          ),
          R = r.useMemo(
            () => ({
              "--transform":
                "up" === o
                  ? "rotate(90deg)"
                  : "down" === o
                  ? "rotate(-90deg)"
                  : "none",
            }),
            [o]
          ),
          D = r.useCallback(
            (e) =>
              [...Array(Number.isFinite(e) && e >= 0 ? e : 0)].map((e, t) =>
                n.default.createElement(
                  r.Fragment,
                  { key: t },
                  r.Children.map(b, (e) =>
                    n.default.createElement(
                      "div",
                      { style: R, className: "rfm-child" },
                      e
                    )
                  )
                )
              ),
            [R, b]
          );
        return C
          ? n.default.createElement(
              "div",
              { ref: O, style: A, className: "rfm-marquee-container " + t },
              h &&
                n.default.createElement("div", {
                  style: z,
                  className: "rfm-overlay",
                }),
              n.default.createElement(
                "div",
                {
                  className: "rfm-marquee",
                  style: N,
                  onAnimationIteration: g,
                  onAnimationEnd: m,
                },
                n.default.createElement(
                  "div",
                  { className: "rfm-initial-child-container", ref: _ },
                  r.Children.map(b, (e) =>
                    n.default.createElement(
                      "div",
                      { style: R, className: "rfm-child" },
                      e
                    )
                  )
                ),
                D(T - 1)
              ),
              n.default.createElement(
                "div",
                { className: "rfm-marquee", style: N },
                D(T)
              )
            )
          : null;
      });
      t.Z = s;
    },
    47: function (e, t, i) {
      "use strict";
      i.d(t, {
        ac: function () {
          return L;
        },
      });
      var r = i(7294),
        n = i(9180),
        s = i.n(n),
        a = /[A-Z]/g,
        l = /^ms-/,
        o = {};
      function d(e) {
        return "-" + e.toLowerCase();
      }
      var c = function (e) {
          if (o.hasOwnProperty(e)) return o[e];
          var t = e.replace(a, d);
          return (o[e] = l.test(t) ? "-" + t : t);
        },
        u = i(5697),
        h = i.n(u);
      let p = h().oneOfType([h().string, h().number]),
        f = {
          all: h().bool,
          grid: h().bool,
          aural: h().bool,
          braille: h().bool,
          handheld: h().bool,
          print: h().bool,
          projection: h().bool,
          screen: h().bool,
          tty: h().bool,
          tv: h().bool,
          embossed: h().bool,
        },
        { type: m, ...g } = {
          orientation: h().oneOf(["portrait", "landscape"]),
          scan: h().oneOf(["progressive", "interlace"]),
          aspectRatio: h().string,
          deviceAspectRatio: h().string,
          height: p,
          deviceHeight: p,
          width: p,
          deviceWidth: p,
          color: h().bool,
          colorIndex: h().bool,
          monochrome: h().bool,
          resolution: p,
          type: Object.keys(f),
        },
        v = {
          minAspectRatio: h().string,
          maxAspectRatio: h().string,
          minDeviceAspectRatio: h().string,
          maxDeviceAspectRatio: h().string,
          minHeight: p,
          maxHeight: p,
          minDeviceHeight: p,
          maxDeviceHeight: p,
          minWidth: p,
          maxWidth: p,
          minDeviceWidth: p,
          maxDeviceWidth: p,
          minColor: h().number,
          maxColor: h().number,
          minColorIndex: h().number,
          maxColorIndex: h().number,
          minMonochrome: h().number,
          maxMonochrome: h().number,
          minResolution: p,
          maxResolution: p,
          ...g,
        };
      var b = { ...f, ...v };
      let w = (e) => `not ${e}`,
        y = (e, t) => {
          let i = c(e);
          return ("number" == typeof t && (t = `${t}px`), !0 === t)
            ? i
            : !1 === t
            ? w(i)
            : `(${i}: ${t})`;
        },
        x = (e) => e.join(" and "),
        S = (e) => {
          let t = [];
          return (
            Object.keys(b).forEach((i) => {
              let r = e[i];
              null != r && t.push(y(i, r));
            }),
            x(t)
          );
        },
        E = (0, r.createContext)(void 0),
        T = (e) => e.query || S(e),
        M = (e) => {
          if (e)
            return Object.keys(e).reduce((t, i) => ((t[c(i)] = e[i]), t), {});
        },
        C = () => {
          let e = (0, r.useRef)(!1);
          return (
            (0, r.useEffect)(() => {
              e.current = !0;
            }, []),
            e.current
          );
        },
        k = (e) => {
          let t = (0, r.useContext)(E),
            i = () => M(e) || M(t),
            [n, s] = (0, r.useState)(i);
          return (
            (0, r.useEffect)(() => {
              let e = i();
              !(function (e, t) {
                if (e === t) return !0;
                if (!e || !t) return !1;
                let i = Object.keys(e),
                  r = Object.keys(t),
                  n = i.length;
                if (r.length !== n) return !1;
                for (let r = 0; r < n; r++) {
                  let n = i[r];
                  if (
                    e[n] !== t[n] ||
                    !Object.prototype.hasOwnProperty.call(t, n)
                  )
                    return !1;
                }
                return !0;
              })(n, e) && s(e);
            }, [e, t]),
            n
          );
        },
        P = (e) => {
          let t = () => T(e),
            [i, n] = (0, r.useState)(t);
          return (
            (0, r.useEffect)(() => {
              let e = t();
              i !== e && n(e);
            }, [e]),
            i
          );
        },
        O = (e, t) => {
          let i = () => s()(e, t || {}, !!t),
            [n, a] = (0, r.useState)(i),
            l = C();
          return (
            (0, r.useEffect)(() => {
              if (l) {
                let e = i();
                return (
                  a(e),
                  () => {
                    e && e.dispose();
                  }
                );
              }
            }, [e, t]),
            n
          );
        },
        _ = (e) => {
          let [t, i] = (0, r.useState)(e.matches);
          return (
            (0, r.useEffect)(() => {
              let t = (e) => {
                i(e.matches);
              };
              return (
                e.addListener(t),
                i(e.matches),
                () => {
                  e.removeListener(t);
                }
              );
            }, [e]),
            t
          );
        },
        L = (e, t, i) => {
          let n = k(t),
            s = P(e);
          if (!s) throw Error("Invalid or missing MediaQuery!");
          let a = O(s, n),
            l = _(a),
            o = C();
          return (
            (0, r.useEffect)(() => {
              o && i && i(l);
            }, [l]),
            (0, r.useEffect)(
              () => () => {
                a && a.dispose();
              },
              []
            ),
            l
          );
        };
    },
    9676: function (e, t, i) {
      "use strict";
      let r, n;
      /*!
       * @kurkle/color v0.3.4
       * https://github.com/kurkle/color#readme
       * (c) 2024 Jukka Kurkela
       * Released under the MIT License
       */ function s(e) {
        return (e + 0.5) | 0;
      }
      i.d(t, {
        $: function () {
          return th;
        },
        A: function () {
          return eN;
        },
        B: function () {
          return ez;
        },
        C: function () {
          return tc;
        },
        D: function () {
          return eM;
        },
        E: function () {
          return tE;
        },
        F: function () {
          return G;
        },
        G: function () {
          return tJ;
        },
        H: function () {
          return eu;
        },
        I: function () {
          return tG;
        },
        J: function () {
          return t2;
        },
        K: function () {
          return t1;
        },
        L: function () {
          return eH;
        },
        M: function () {
          return tV;
        },
        N: function () {
          return eb;
        },
        O: function () {
          return B;
        },
        P: function () {
          return ea;
        },
        Q: function () {
          return V;
        },
        R: function () {
          return tC;
        },
        S: function () {
          return e_;
        },
        T: function () {
          return el;
        },
        U: function () {
          return eE;
        },
        V: function () {
          return tn;
        },
        W: function () {
          return eL;
        },
        X: function () {
          return ta;
        },
        Y: function () {
          return tu;
        },
        Z: function () {
          return tm;
        },
        _: function () {
          return eB;
        },
        a: function () {
          return tM;
        },
        a0: function () {
          return tT;
        },
        a1: function () {
          return eV;
        },
        a2: function () {
          return eG;
        },
        a3: function () {
          return e6;
        },
        a4: function () {
          return Z;
        },
        a5: function () {
          return et;
        },
        a6: function () {
          return e7;
        },
        a7: function () {
          return er;
        },
        a8: function () {
          return function e(t, i, r, n) {
            return new Proxy(
              {
                _cacheable: !1,
                _proxy: t,
                _context: i,
                _subProxy: r,
                _stack: new Set(),
                _descriptors: tO(t, n),
                setContext: (i) => e(t, i, r, n),
                override: (s) => e(t.override(s), i, r, n),
              },
              {
                deleteProperty: (e, i) => (delete e[i], delete t[i], !0),
                get: (t, i, r) =>
                  tI(t, i, () =>
                    (function (t, i, r) {
                      let {
                          _proxy: n,
                          _context: s,
                          _subProxy: a,
                          _descriptors: l,
                        } = t,
                        o = n[i];
                      return (
                        er(o) &&
                          l.isScriptable(i) &&
                          (o = (function (e, t, i, r) {
                            let {
                              _proxy: n,
                              _context: s,
                              _subProxy: a,
                              _stack: l,
                            } = i;
                            if (l.has(e))
                              throw Error(
                                "Recursion detected: " +
                                  Array.from(l).join("->") +
                                  "->" +
                                  e
                              );
                            l.add(e);
                            let o = t(s, a || r);
                            return (
                              l.delete(e),
                              tL(e, o) && (o = tz(n._scopes, n, e, o)),
                              o
                            );
                          })(i, o, t, r)),
                        D(o) &&
                          o.length &&
                          (o = (function (t, i, r, n) {
                            let {
                              _proxy: s,
                              _context: a,
                              _subProxy: l,
                              _descriptors: o,
                            } = r;
                            if (void 0 !== a.index && n(t))
                              return i[a.index % i.length];
                            if ($(i[0])) {
                              let r = i,
                                n = s._scopes.filter((e) => e !== r);
                              for (let d of ((i = []), r)) {
                                let r = tz(n, s, t, d);
                                i.push(e(r, a, l && l[t], o));
                              }
                            }
                            return i;
                          })(i, o, t, l.isIndexable)),
                        tL(i, o) && (o = e(o, s, a && a[i], l)),
                        o
                      );
                    })(t, i, r)
                  ),
                getOwnPropertyDescriptor: (e, i) =>
                  e._descriptors.allKeys
                    ? Reflect.has(t, i)
                      ? { enumerable: !0, configurable: !0 }
                      : void 0
                    : Reflect.getOwnPropertyDescriptor(t, i),
                getPrototypeOf: () => Reflect.getPrototypeOf(t),
                has: (e, i) => Reflect.has(t, i),
                ownKeys: () => Reflect.ownKeys(t),
                set: (e, i, r) => ((t[i] = r), delete e[i], !0),
              }
            );
          };
        },
        a9: function () {
          return tP;
        },
        aA: function () {
          return t9;
        },
        aB: function () {
          return eq;
        },
        aC: function () {
          return t6;
        },
        aD: function () {
          return td;
        },
        aE: function () {
          return eC;
        },
        aF: function () {
          return z;
        },
        aG: function () {
          return ex;
        },
        aH: function () {
          return ev;
        },
        aI: function () {
          return ey;
        },
        aJ: function () {
          return eg;
        },
        aK: function () {
          return eT;
        },
        aL: function () {
          return e9;
        },
        aM: function () {
          return ef;
        },
        aN: function () {
          return ts;
        },
        aO: function () {
          return eR;
        },
        aP: function () {
          return eA;
        },
        aa: function () {
          return tO;
        },
        ab: function () {
          return K;
        },
        ac: function () {
          return N;
        },
        ad: function () {
          return eW;
        },
        ae: function () {
          return t0;
        },
        af: function () {
          return tl;
        },
        ag: function () {
          return en;
        },
        ah: function () {
          return q;
        },
        ai: function () {
          return es;
        },
        aj: function () {
          return eI;
        },
        ak: function () {
          return ty;
        },
        al: function () {
          return tW;
        },
        am: function () {
          return ir;
        },
        an: function () {
          return ii;
        },
        ao: function () {
          return t8;
        },
        ap: function () {
          return t3;
        },
        aq: function () {
          return t5;
        },
        ar: function () {
          return tp;
        },
        as: function () {
          return tf;
        },
        at: function () {
          return to;
        },
        au: function () {
          return tg;
        },
        av: function () {
          return tx;
        },
        aw: function () {
          return tS;
        },
        ax: function () {
          return it;
        },
        ay: function () {
          return eP;
        },
        az: function () {
          return t4;
        },
        b: function () {
          return D;
        },
        c: function () {
          return e0;
        },
        d: function () {
          return tr;
        },
        e: function () {
          return eQ;
        },
        f: function () {
          return ee;
        },
        g: function () {
          return j;
        },
        h: function () {
          return ei;
        },
        i: function () {
          return $;
        },
        j: function () {
          return tk;
        },
        k: function () {
          return R;
        },
        l: function () {
          return e$;
        },
        m: function () {
          return H;
        },
        n: function () {
          return W;
        },
        o: function () {
          return e3;
        },
        p: function () {
          return eO;
        },
        q: function () {
          return eY;
        },
        r: function () {
          return eF;
        },
        s: function () {
          return em;
        },
        t: function () {
          return eS;
        },
        u: function () {
          return ej;
        },
        v: function () {
          return F;
        },
        w: function () {
          return eX;
        },
        x: function () {
          return ew;
        },
        y: function () {
          return t$;
        },
        z: function () {
          return tK;
        },
      });
      let a = (e, t, i) => Math.max(Math.min(e, i), t);
      function l(e) {
        return a(s(2.55 * e), 0, 255);
      }
      function o(e) {
        return a(s(255 * e), 0, 255);
      }
      function d(e) {
        return a(s(e / 2.55) / 100, 0, 1);
      }
      function c(e) {
        return a(s(100 * e), 0, 100);
      }
      let u = {
          0: 0,
          1: 1,
          2: 2,
          3: 3,
          4: 4,
          5: 5,
          6: 6,
          7: 7,
          8: 8,
          9: 9,
          A: 10,
          B: 11,
          C: 12,
          D: 13,
          E: 14,
          F: 15,
          a: 10,
          b: 11,
          c: 12,
          d: 13,
          e: 14,
          f: 15,
        },
        h = [..."0123456789ABCDEF"],
        p = (e) => h[15 & e],
        f = (e) => h[(240 & e) >> 4] + h[15 & e],
        m = (e) => (240 & e) >> 4 == (15 & e),
        g = (e) => m(e.r) && m(e.g) && m(e.b) && m(e.a),
        v = (e, t) => (e < 255 ? t(e) : ""),
        b =
          /^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;
      function w(e, t, i) {
        let r = t * Math.min(i, 1 - i),
          n = (t, n = (t + e / 30) % 12) =>
            i - r * Math.max(Math.min(n - 3, 9 - n, 1), -1);
        return [n(0), n(8), n(4)];
      }
      function y(e, t, i) {
        let r = (r, n = (r + e / 60) % 6) =>
          i - i * t * Math.max(Math.min(n, 4 - n, 1), 0);
        return [r(5), r(3), r(1)];
      }
      function x(e, t, i) {
        let r;
        let n = w(e, 1, 0.5);
        for (
          t + i > 1 && ((r = 1 / (t + i)), (t *= r), (i *= r)), r = 0;
          r < 3;
          r++
        )
          (n[r] *= 1 - t - i), (n[r] += t);
        return n;
      }
      function S(e) {
        let t, i, r;
        let n = e.r / 255,
          s = e.g / 255,
          a = e.b / 255,
          l = Math.max(n, s, a),
          o = Math.min(n, s, a),
          d = (l + o) / 2;
        return (
          l !== o &&
            ((r = l - o),
            (i = d > 0.5 ? r / (2 - l - o) : r / (l + o)),
            (t =
              60 *
                (t =
                  n === l
                    ? (s - a) / r + (s < a ? 6 : 0)
                    : s === l
                    ? (a - n) / r + 2
                    : (n - s) / r + 4) +
              0.5)),
          [0 | t, i || 0, d]
        );
      }
      function E(e, t, i, r) {
        return (Array.isArray(t) ? e(t[0], t[1], t[2]) : e(t, i, r)).map(o);
      }
      function T(e) {
        return ((e % 360) + 360) % 360;
      }
      let M = {
          x: "dark",
          Z: "light",
          Y: "re",
          X: "blu",
          W: "gr",
          V: "medium",
          U: "slate",
          A: "ee",
          T: "ol",
          S: "or",
          B: "ra",
          C: "lateg",
          D: "ights",
          R: "in",
          Q: "turquois",
          E: "hi",
          P: "ro",
          O: "al",
          N: "le",
          M: "de",
          L: "yello",
          F: "en",
          K: "ch",
          G: "arks",
          H: "ea",
          I: "ightg",
          J: "wh",
        },
        C = {
          OiceXe: "f0f8ff",
          antiquewEte: "faebd7",
          aqua: "ffff",
          aquamarRe: "7fffd4",
          azuY: "f0ffff",
          beige: "f5f5dc",
          bisque: "ffe4c4",
          black: "0",
          blanKedOmond: "ffebcd",
          Xe: "ff",
          XeviTet: "8a2be2",
          bPwn: "a52a2a",
          burlywood: "deb887",
          caMtXe: "5f9ea0",
          KartYuse: "7fff00",
          KocTate: "d2691e",
          cSO: "ff7f50",
          cSnflowerXe: "6495ed",
          cSnsilk: "fff8dc",
          crimson: "dc143c",
          cyan: "ffff",
          xXe: "8b",
          xcyan: "8b8b",
          xgTMnPd: "b8860b",
          xWay: "a9a9a9",
          xgYF: "6400",
          xgYy: "a9a9a9",
          xkhaki: "bdb76b",
          xmagFta: "8b008b",
          xTivegYF: "556b2f",
          xSange: "ff8c00",
          xScEd: "9932cc",
          xYd: "8b0000",
          xsOmon: "e9967a",
          xsHgYF: "8fbc8f",
          xUXe: "483d8b",
          xUWay: "2f4f4f",
          xUgYy: "2f4f4f",
          xQe: "ced1",
          xviTet: "9400d3",
          dAppRk: "ff1493",
          dApskyXe: "bfff",
          dimWay: "696969",
          dimgYy: "696969",
          dodgerXe: "1e90ff",
          fiYbrick: "b22222",
          flSOwEte: "fffaf0",
          foYstWAn: "228b22",
          fuKsia: "ff00ff",
          gaRsbSo: "dcdcdc",
          ghostwEte: "f8f8ff",
          gTd: "ffd700",
          gTMnPd: "daa520",
          Way: "808080",
          gYF: "8000",
          gYFLw: "adff2f",
          gYy: "808080",
          honeyMw: "f0fff0",
          hotpRk: "ff69b4",
          RdianYd: "cd5c5c",
          Rdigo: "4b0082",
          ivSy: "fffff0",
          khaki: "f0e68c",
          lavFMr: "e6e6fa",
          lavFMrXsh: "fff0f5",
          lawngYF: "7cfc00",
          NmoncEffon: "fffacd",
          ZXe: "add8e6",
          ZcSO: "f08080",
          Zcyan: "e0ffff",
          ZgTMnPdLw: "fafad2",
          ZWay: "d3d3d3",
          ZgYF: "90ee90",
          ZgYy: "d3d3d3",
          ZpRk: "ffb6c1",
          ZsOmon: "ffa07a",
          ZsHgYF: "20b2aa",
          ZskyXe: "87cefa",
          ZUWay: "778899",
          ZUgYy: "778899",
          ZstAlXe: "b0c4de",
          ZLw: "ffffe0",
          lime: "ff00",
          limegYF: "32cd32",
          lRF: "faf0e6",
          magFta: "ff00ff",
          maPon: "800000",
          VaquamarRe: "66cdaa",
          VXe: "cd",
          VScEd: "ba55d3",
          VpurpN: "9370db",
          VsHgYF: "3cb371",
          VUXe: "7b68ee",
          VsprRggYF: "fa9a",
          VQe: "48d1cc",
          VviTetYd: "c71585",
          midnightXe: "191970",
          mRtcYam: "f5fffa",
          mistyPse: "ffe4e1",
          moccasR: "ffe4b5",
          navajowEte: "ffdead",
          navy: "80",
          Tdlace: "fdf5e6",
          Tive: "808000",
          TivedBb: "6b8e23",
          Sange: "ffa500",
          SangeYd: "ff4500",
          ScEd: "da70d6",
          pOegTMnPd: "eee8aa",
          pOegYF: "98fb98",
          pOeQe: "afeeee",
          pOeviTetYd: "db7093",
          papayawEp: "ffefd5",
          pHKpuff: "ffdab9",
          peru: "cd853f",
          pRk: "ffc0cb",
          plum: "dda0dd",
          powMrXe: "b0e0e6",
          purpN: "800080",
          YbeccapurpN: "663399",
          Yd: "ff0000",
          Psybrown: "bc8f8f",
          PyOXe: "4169e1",
          saddNbPwn: "8b4513",
          sOmon: "fa8072",
          sandybPwn: "f4a460",
          sHgYF: "2e8b57",
          sHshell: "fff5ee",
          siFna: "a0522d",
          silver: "c0c0c0",
          skyXe: "87ceeb",
          UXe: "6a5acd",
          UWay: "708090",
          UgYy: "708090",
          snow: "fffafa",
          sprRggYF: "ff7f",
          stAlXe: "4682b4",
          tan: "d2b48c",
          teO: "8080",
          tEstN: "d8bfd8",
          tomato: "ff6347",
          Qe: "40e0d0",
          viTet: "ee82ee",
          JHt: "f5deb3",
          wEte: "ffffff",
          wEtesmoke: "f5f5f5",
          Lw: "ffff00",
          LwgYF: "9acd32",
        },
        k =
          /^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/,
        P = (e) =>
          e <= 0.0031308 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - 0.055,
        O = (e) =>
          e <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
      function _(e, t, i) {
        if (e) {
          let r = S(e);
          (r[t] = Math.max(0, Math.min(r[t] + r[t] * i, 0 === t ? 360 : 1))),
            (r = E(w, r, void 0, void 0)),
            (e.r = r[0]),
            (e.g = r[1]),
            (e.b = r[2]);
        }
      }
      function L(e, t) {
        return e ? Object.assign(t || {}, e) : e;
      }
      function I(e) {
        var t = { r: 0, g: 0, b: 0, a: 255 };
        return (
          Array.isArray(e)
            ? e.length >= 3 &&
              ((t = { r: e[0], g: e[1], b: e[2], a: 255 }),
              e.length > 3 && (t.a = o(e[3])))
            : ((t = L(e, { r: 0, g: 0, b: 0, a: 1 })).a = o(t.a)),
          t
        );
      }
      class A {
        constructor(e) {
          let t;
          if (e instanceof A) return e;
          let i = typeof e;
          if ("object" === i) t = I(e);
          else if ("string" === i) {
            var n, s;
            (s = e.length),
              "#" === e[0] &&
                (4 === s || 5 === s
                  ? (n = {
                      r: 255 & (17 * u[e[1]]),
                      g: 255 & (17 * u[e[2]]),
                      b: 255 & (17 * u[e[3]]),
                      a: 5 === s ? 17 * u[e[4]] : 255,
                    })
                  : (7 === s || 9 === s) &&
                    (n = {
                      r: (u[e[1]] << 4) | u[e[2]],
                      g: (u[e[3]] << 4) | u[e[4]],
                      b: (u[e[5]] << 4) | u[e[6]],
                      a: 9 === s ? (u[e[7]] << 4) | u[e[8]] : 255,
                    })),
              (t =
                n ||
                (function (e) {
                  r ||
                    ((r = (function () {
                      let e, t, i, r, n;
                      let s = {},
                        a = Object.keys(C),
                        l = Object.keys(M);
                      for (e = 0; e < a.length; e++) {
                        for (t = 0, r = n = a[e]; t < l.length; t++)
                          (i = l[t]), (n = n.replace(i, M[i]));
                        (i = parseInt(C[r], 16)),
                          (s[n] = [(i >> 16) & 255, (i >> 8) & 255, 255 & i]);
                      }
                      return s;
                    })()).transparent = [0, 0, 0, 0]);
                  let t = r[e.toLowerCase()];
                  return (
                    t && {
                      r: t[0],
                      g: t[1],
                      b: t[2],
                      a: 4 === t.length ? t[3] : 255,
                    }
                  );
                })(e) ||
                ("r" === e.charAt(0)
                  ? (function (e) {
                      let t, i, r;
                      let n = k.exec(e),
                        s = 255;
                      if (n) {
                        if (n[7] !== t) {
                          let e = +n[7];
                          s = n[8] ? l(e) : a(255 * e, 0, 255);
                        }
                        return (
                          (t = +n[1]),
                          (i = +n[3]),
                          (r = +n[5]),
                          {
                            r: (t = 255 & (n[2] ? l(t) : a(t, 0, 255))),
                            g: (i = 255 & (n[4] ? l(i) : a(i, 0, 255))),
                            b: (r = 255 & (n[6] ? l(r) : a(r, 0, 255))),
                            a: s,
                          }
                        );
                      }
                    })(e)
                  : (function (e) {
                      let t;
                      let i = b.exec(e),
                        r = 255;
                      if (!i) return;
                      i[5] !== t && (r = i[6] ? l(+i[5]) : o(+i[5]));
                      let n = T(+i[2]),
                        s = +i[3] / 100,
                        a = +i[4] / 100;
                      return {
                        r: (t =
                          "hwb" === i[1]
                            ? E(x, n, s, a)
                            : "hsv" === i[1]
                            ? E(y, n, s, a)
                            : E(w, n, s, a))[0],
                        g: t[1],
                        b: t[2],
                        a: r,
                      };
                    })(e)));
          }
          (this._rgb = t), (this._valid = !!t);
        }
        get valid() {
          return this._valid;
        }
        get rgb() {
          var e = L(this._rgb);
          return e && (e.a = d(e.a)), e;
        }
        set rgb(e) {
          this._rgb = I(e);
        }
        rgbString() {
          var e;
          return this._valid
            ? (e = this._rgb) &&
                (e.a < 255
                  ? `rgba(${e.r}, ${e.g}, ${e.b}, ${d(e.a)})`
                  : `rgb(${e.r}, ${e.g}, ${e.b})`)
            : void 0;
        }
        hexString() {
          var e, t;
          return this._valid
            ? ((t = g((e = this._rgb)) ? p : f),
              e ? "#" + t(e.r) + t(e.g) + t(e.b) + v(e.a, t) : void 0)
            : void 0;
        }
        hslString() {
          return this._valid
            ? (function (e) {
                if (!e) return;
                let t = S(e),
                  i = t[0],
                  r = c(t[1]),
                  n = c(t[2]);
                return e.a < 255
                  ? `hsla(${i}, ${r}%, ${n}%, ${d(e.a)})`
                  : `hsl(${i}, ${r}%, ${n}%)`;
              })(this._rgb)
            : void 0;
        }
        mix(e, t) {
          if (e) {
            let i;
            let r = this.rgb,
              n = e.rgb,
              s = t === i ? 0.5 : t,
              a = 2 * s - 1,
              l = r.a - n.a,
              o = ((a * l == -1 ? a : (a + l) / (1 + a * l)) + 1) / 2;
            (i = 1 - o),
              (r.r = 255 & (o * r.r + i * n.r + 0.5)),
              (r.g = 255 & (o * r.g + i * n.g + 0.5)),
              (r.b = 255 & (o * r.b + i * n.b + 0.5)),
              (r.a = s * r.a + (1 - s) * n.a),
              (this.rgb = r);
          }
          return this;
        }
        interpolate(e, t) {
          return (
            e &&
              (this._rgb = (function (e, t, i) {
                let r = O(d(e.r)),
                  n = O(d(e.g)),
                  s = O(d(e.b));
                return {
                  r: o(P(r + i * (O(d(t.r)) - r))),
                  g: o(P(n + i * (O(d(t.g)) - n))),
                  b: o(P(s + i * (O(d(t.b)) - s))),
                  a: e.a + i * (t.a - e.a),
                };
              })(this._rgb, e._rgb, t)),
            this
          );
        }
        clone() {
          return new A(this.rgb);
        }
        alpha(e) {
          return (this._rgb.a = o(e)), this;
        }
        clearer(e) {
          let t = this._rgb;
          return (t.a *= 1 - e), this;
        }
        greyscale() {
          let e = this._rgb,
            t = s(0.3 * e.r + 0.59 * e.g + 0.11 * e.b);
          return (e.r = e.g = e.b = t), this;
        }
        opaquer(e) {
          let t = this._rgb;
          return (t.a *= 1 + e), this;
        }
        negate() {
          let e = this._rgb;
          return (e.r = 255 - e.r), (e.g = 255 - e.g), (e.b = 255 - e.b), this;
        }
        lighten(e) {
          return _(this._rgb, 2, e), this;
        }
        darken(e) {
          return _(this._rgb, 2, -e), this;
        }
        saturate(e) {
          return _(this._rgb, 1, e), this;
        }
        desaturate(e) {
          return _(this._rgb, 1, -e), this;
        }
        rotate(e) {
          var t, i;
          return (
            ((i = S((t = this._rgb)))[0] = T(i[0] + e)),
            (i = E(w, i, void 0, void 0)),
            (t.r = i[0]),
            (t.g = i[1]),
            (t.b = i[2]),
            this
          );
        }
      }
      /*!
       * Chart.js v4.4.7
       * https://www.chartjs.org
       * (c) 2024 Chart.js Contributors
       * Released under the MIT License
       */ function z() {}
      let N = ((n = 0), () => n++);
      function R(e) {
        return null == e;
      }
      function D(e) {
        if (Array.isArray && Array.isArray(e)) return !0;
        let t = Object.prototype.toString.call(e);
        return "[object" === t.slice(0, 7) && "Array]" === t.slice(-6);
      }
      function $(e) {
        return (
          null !== e && "[object Object]" === Object.prototype.toString.call(e)
        );
      }
      function j(e) {
        return ("number" == typeof e || e instanceof Number) && isFinite(+e);
      }
      function B(e, t) {
        return j(e) ? e : t;
      }
      function F(e, t) {
        return void 0 === e ? t : e;
      }
      let H = (e, t) =>
          "string" == typeof e && e.endsWith("%")
            ? parseFloat(e) / 100
            : +e / t,
        W = (e, t) =>
          "string" == typeof e && e.endsWith("%")
            ? (parseFloat(e) / 100) * t
            : +e;
      function V(e, t, i) {
        if (e && "function" == typeof e.call) return e.apply(i, t);
      }
      function G(e, t, i, r) {
        let n, s, a;
        if (D(e)) {
          if (((s = e.length), r))
            for (n = s - 1; n >= 0; n--) t.call(i, e[n], n);
          else for (n = 0; n < s; n++) t.call(i, e[n], n);
        } else if ($(e))
          for (n = 0, s = (a = Object.keys(e)).length; n < s; n++)
            t.call(i, e[a[n]], a[n]);
      }
      function q(e, t) {
        let i, r, n, s;
        if (!e || !t || e.length !== t.length) return !1;
        for (i = 0, r = e.length; i < r; ++i)
          if (
            ((n = e[i]),
            (s = t[i]),
            n.datasetIndex !== s.datasetIndex || n.index !== s.index)
          )
            return !1;
        return !0;
      }
      function Y(e) {
        if (D(e)) return e.map(Y);
        if ($(e)) {
          let t = Object.create(null),
            i = Object.keys(e),
            r = i.length,
            n = 0;
          for (; n < r; ++n) t[i[n]] = Y(e[i[n]]);
          return t;
        }
        return e;
      }
      function X(e) {
        return -1 === ["__proto__", "prototype", "constructor"].indexOf(e);
      }
      function U(e, t, i, r) {
        if (!X(e)) return;
        let n = t[e],
          s = i[e];
        $(n) && $(s) ? Z(n, s, r) : (t[e] = Y(s));
      }
      function Z(e, t, i) {
        let r;
        let n = D(t) ? t : [t],
          s = n.length;
        if (!$(e)) return e;
        let a = (i = i || {}).merger || U;
        for (let t = 0; t < s; ++t) {
          if (!$((r = n[t]))) continue;
          let s = Object.keys(r);
          for (let t = 0, n = s.length; t < n; ++t) a(s[t], e, r, i);
        }
        return e;
      }
      function K(e, t) {
        return Z(e, t, { merger: Q });
      }
      function Q(e, t, i) {
        if (!X(e)) return;
        let r = t[e],
          n = i[e];
        $(r) && $(n)
          ? K(r, n)
          : Object.prototype.hasOwnProperty.call(t, e) || (t[e] = Y(n));
      }
      let J = { "": (e) => e, x: (e) => e.x, y: (e) => e.y };
      function ee(e, t) {
        return (
          J[t] ||
          (J[t] = (function (e) {
            let t = (function (e) {
              let t = e.split("."),
                i = [],
                r = "";
              for (let e of t)
                (r += e).endsWith("\\")
                  ? (r = r.slice(0, -1) + ".")
                  : (i.push(r), (r = ""));
              return i;
            })(e);
            return (e) => {
              for (let i of t) {
                if ("" === i) break;
                e = e && e[i];
              }
              return e;
            };
          })(t))
        )(e);
      }
      function et(e) {
        return e.charAt(0).toUpperCase() + e.slice(1);
      }
      let ei = (e) => void 0 !== e,
        er = (e) => "function" == typeof e,
        en = (e, t) => {
          if (e.size !== t.size) return !1;
          for (let i of e) if (!t.has(i)) return !1;
          return !0;
        };
      function es(e) {
        return (
          "mouseup" === e.type || "click" === e.type || "contextmenu" === e.type
        );
      }
      let ea = Math.PI,
        el = 2 * ea,
        eo = el + ea,
        ed = Number.POSITIVE_INFINITY,
        ec = ea / 180,
        eu = ea / 2,
        eh = ea / 4,
        ep = (2 * ea) / 3,
        ef = Math.log10,
        em = Math.sign;
      function eg(e, t, i) {
        return Math.abs(e - t) < i;
      }
      function ev(e) {
        let t = Math.round(e),
          i = Math.pow(10, Math.floor(ef((e = eg(e, t, e / 1e3) ? t : e)))),
          r = e / i;
        return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * i;
      }
      function eb(e) {
        let t;
        let i = [],
          r = Math.sqrt(e);
        for (t = 1; t < r; t++) e % t == 0 && (i.push(t), i.push(e / t));
        return r === (0 | r) && i.push(r), i.sort((e, t) => e - t).pop(), i;
      }
      function ew(e) {
        return !isNaN(parseFloat(e)) && isFinite(e);
      }
      function ey(e, t) {
        let i = Math.round(e);
        return i - t <= e && i + t >= e;
      }
      function ex(e, t, i) {
        let r, n, s;
        for (r = 0, n = e.length; r < n; r++)
          isNaN((s = e[r][i])) ||
            ((t.min = Math.min(t.min, s)), (t.max = Math.max(t.max, s)));
      }
      function eS(e) {
        return (ea / 180) * e;
      }
      function eE(e) {
        return (180 / ea) * e;
      }
      function eT(e) {
        if (!j(e)) return;
        let t = 1,
          i = 0;
        for (; Math.round(e * t) / t !== e; ) (t *= 10), i++;
        return i;
      }
      function eM(e, t) {
        let i = t.x - e.x,
          r = t.y - e.y,
          n = Math.atan2(r, i);
        return (
          n < -0.5 * ea && (n += el),
          { angle: n, distance: Math.sqrt(i * i + r * r) }
        );
      }
      function eC(e, t) {
        return Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2));
      }
      function ek(e, t) {
        return ((e - t + eo) % el) - ea;
      }
      function eP(e) {
        return ((e % el) + el) % el;
      }
      function eO(e, t, i, r) {
        let n = eP(e),
          s = eP(t),
          a = eP(i),
          l = eP(s - n),
          o = eP(a - n),
          d = eP(n - s),
          c = eP(n - a);
        return n === s || n === a || (r && s === a) || (l > o && d < c);
      }
      function e_(e, t, i) {
        return Math.max(t, Math.min(i, e));
      }
      function eL(e) {
        return e_(e, -32768, 32767);
      }
      function eI(e, t, i, r = 1e-6) {
        return e >= Math.min(t, i) - r && e <= Math.max(t, i) + r;
      }
      function eA(e, t, i) {
        let r;
        i = i || ((i) => e[i] < t);
        let n = e.length - 1,
          s = 0;
        for (; n - s > 1; ) i((r = (s + n) >> 1)) ? (s = r) : (n = r);
        return { lo: s, hi: n };
      }
      let ez = (e, t, i, r) =>
          eA(
            e,
            i,
            r
              ? (r) => {
                  let n = e[r][t];
                  return n < i || (n === i && e[r + 1][t] === i);
                }
              : (r) => e[r][t] < i
          ),
        eN = (e, t, i) => eA(e, i, (r) => e[r][t] >= i);
      function eR(e, t, i) {
        let r = 0,
          n = e.length;
        for (; r < n && e[r] < t; ) r++;
        for (; n > r && e[n - 1] > i; ) n--;
        return r > 0 || n < e.length ? e.slice(r, n) : e;
      }
      let eD = ["push", "pop", "shift", "splice", "unshift"];
      function e$(e, t) {
        if (e._chartjs) {
          e._chartjs.listeners.push(t);
          return;
        }
        Object.defineProperty(e, "_chartjs", {
          configurable: !0,
          enumerable: !1,
          value: { listeners: [t] },
        }),
          eD.forEach((t) => {
            let i = "_onData" + et(t),
              r = e[t];
            Object.defineProperty(e, t, {
              configurable: !0,
              enumerable: !1,
              value(...t) {
                let n = r.apply(this, t);
                return (
                  e._chartjs.listeners.forEach((e) => {
                    "function" == typeof e[i] && e[i](...t);
                  }),
                  n
                );
              },
            });
          });
      }
      function ej(e, t) {
        let i = e._chartjs;
        if (!i) return;
        let r = i.listeners,
          n = r.indexOf(t);
        -1 !== n && r.splice(n, 1),
          r.length > 0 ||
            (eD.forEach((t) => {
              delete e[t];
            }),
            delete e._chartjs);
      }
      function eB(e) {
        let t = new Set(e);
        return t.size === e.length ? e : Array.from(t);
      }
      let eF =
        "undefined" == typeof window
          ? function (e) {
              return e();
            }
          : window.requestAnimationFrame;
      function eH(e, t) {
        let i = [],
          r = !1;
        return function (...n) {
          (i = n),
            r ||
              ((r = !0),
              eF.call(window, () => {
                (r = !1), e.apply(t, i);
              }));
        };
      }
      function eW(e, t) {
        let i;
        return function (...r) {
          return (
            t ? (clearTimeout(i), (i = setTimeout(e, t, r))) : e.apply(this, r),
            t
          );
        };
      }
      let eV = (e) =>
          "start" === e ? "left" : "end" === e ? "right" : "center",
        eG = (e, t, i) => ("start" === e ? t : "end" === e ? i : (t + i) / 2),
        eq = (e, t, i, r) =>
          e === (r ? "left" : "right") ? i : "center" === e ? (t + i) / 2 : t;
      function eY(e, t, i) {
        let r = t.length,
          n = 0,
          s = r;
        if (e._sorted) {
          let { iScale: a, _parsed: l } = e,
            o = a.axis,
            {
              min: d,
              max: c,
              minDefined: u,
              maxDefined: h,
            } = a.getUserBounds();
          u &&
            (n = e_(
              Math.min(
                ez(l, o, d).lo,
                i ? r : ez(t, o, a.getPixelForValue(d)).lo
              ),
              0,
              r - 1
            )),
            (s = h
              ? e_(
                  Math.max(
                    ez(l, a.axis, c, !0).hi + 1,
                    i ? 0 : ez(t, o, a.getPixelForValue(c), !0).hi + 1
                  ),
                  n,
                  r
                ) - n
              : r - n);
        }
        return { start: n, count: s };
      }
      function eX(e) {
        let { xScale: t, yScale: i, _scaleRanges: r } = e,
          n = { xmin: t.min, xmax: t.max, ymin: i.min, ymax: i.max };
        if (!r) return (e._scaleRanges = n), !0;
        let s =
          r.xmin !== t.min ||
          r.xmax !== t.max ||
          r.ymin !== i.min ||
          r.ymax !== i.max;
        return Object.assign(r, n), s;
      }
      let eU = (e) => 0 === e || 1 === e,
        eZ = (e, t, i) =>
          -(Math.pow(2, 10 * (e -= 1)) * Math.sin(((e - t) * el) / i)),
        eK = (e, t, i) =>
          Math.pow(2, -10 * e) * Math.sin(((e - t) * el) / i) + 1,
        eQ = {
          linear: (e) => e,
          easeInQuad: (e) => e * e,
          easeOutQuad: (e) => -e * (e - 2),
          easeInOutQuad: (e) =>
            (e /= 0.5) < 1 ? 0.5 * e * e : -0.5 * (--e * (e - 2) - 1),
          easeInCubic: (e) => e * e * e,
          easeOutCubic: (e) => (e -= 1) * e * e + 1,
          easeInOutCubic: (e) =>
            (e /= 0.5) < 1 ? 0.5 * e * e * e : 0.5 * ((e -= 2) * e * e + 2),
          easeInQuart: (e) => e * e * e * e,
          easeOutQuart: (e) => -((e -= 1) * e * e * e - 1),
          easeInOutQuart: (e) =>
            (e /= 0.5) < 1
              ? 0.5 * e * e * e * e
              : -0.5 * ((e -= 2) * e * e * e - 2),
          easeInQuint: (e) => e * e * e * e * e,
          easeOutQuint: (e) => (e -= 1) * e * e * e * e + 1,
          easeInOutQuint: (e) =>
            (e /= 0.5) < 1
              ? 0.5 * e * e * e * e * e
              : 0.5 * ((e -= 2) * e * e * e * e + 2),
          easeInSine: (e) => -Math.cos(e * eu) + 1,
          easeOutSine: (e) => Math.sin(e * eu),
          easeInOutSine: (e) => -0.5 * (Math.cos(ea * e) - 1),
          easeInExpo: (e) => (0 === e ? 0 : Math.pow(2, 10 * (e - 1))),
          easeOutExpo: (e) => (1 === e ? 1 : -Math.pow(2, -10 * e) + 1),
          easeInOutExpo: (e) =>
            eU(e)
              ? e
              : e < 0.5
              ? 0.5 * Math.pow(2, 10 * (2 * e - 1))
              : 0.5 * (-Math.pow(2, -10 * (2 * e - 1)) + 2),
          easeInCirc: (e) => (e >= 1 ? e : -(Math.sqrt(1 - e * e) - 1)),
          easeOutCirc: (e) => Math.sqrt(1 - (e -= 1) * e),
          easeInOutCirc: (e) =>
            (e /= 0.5) < 1
              ? -0.5 * (Math.sqrt(1 - e * e) - 1)
              : 0.5 * (Math.sqrt(1 - (e -= 2) * e) + 1),
          easeInElastic: (e) => (eU(e) ? e : eZ(e, 0.075, 0.3)),
          easeOutElastic: (e) => (eU(e) ? e : eK(e, 0.075, 0.3)),
          easeInOutElastic: (e) =>
            eU(e)
              ? e
              : e < 0.5
              ? 0.5 * eZ(2 * e, 0.1125, 0.45)
              : 0.5 + 0.5 * eK(2 * e - 1, 0.1125, 0.45),
          easeInBack: (e) => e * e * (2.70158 * e - 1.70158),
          easeOutBack: (e) => (e -= 1) * e * (2.70158 * e + 1.70158) + 1,
          easeInOutBack(e) {
            let t = 1.70158;
            return (e /= 0.5) < 1
              ? e * e * (((t *= 1.525) + 1) * e - t) * 0.5
              : 0.5 * ((e -= 2) * e * (((t *= 1.525) + 1) * e + t) + 2);
          },
          easeInBounce: (e) => 1 - eQ.easeOutBounce(1 - e),
          easeOutBounce: (e) =>
            e < 0.36363636363636365
              ? 7.5625 * e * e
              : e < 0.7272727272727273
              ? 7.5625 * (e -= 0.5454545454545454) * e + 0.75
              : e < 0.9090909090909091
              ? 7.5625 * (e -= 0.8181818181818182) * e + 0.9375
              : 7.5625 * (e -= 0.9545454545454546) * e + 0.984375,
          easeInOutBounce: (e) =>
            e < 0.5
              ? 0.5 * eQ.easeInBounce(2 * e)
              : 0.5 * eQ.easeOutBounce(2 * e - 1) + 0.5,
        };
      function eJ(e) {
        if (e && "object" == typeof e) {
          let t = e.toString();
          return (
            "[object CanvasPattern]" === t || "[object CanvasGradient]" === t
          );
        }
        return !1;
      }
      function e0(e) {
        return eJ(e) ? e : new A(e);
      }
      function e1(e) {
        return eJ(e) ? e : new A(e).saturate(0.5).darken(0.1).hexString();
      }
      let e2 = ["x", "y", "borderWidth", "radius", "tension"],
        e5 = ["color", "borderColor", "backgroundColor"],
        e8 = new Map();
      function e3(e, t, i) {
        return (function (e, t) {
          let i = e + JSON.stringify((t = t || {})),
            r = e8.get(i);
          return r || ((r = new Intl.NumberFormat(e, t)), e8.set(i, r)), r;
        })(t, i).format(e);
      }
      let e4 = {
        values: (e) => (D(e) ? e : "" + e),
        numeric(e, t, i) {
          let r;
          if (0 === e) return "0";
          let n = this.chart.options.locale,
            s = e;
          if (i.length > 1) {
            let t;
            let n = Math.max(
              Math.abs(i[0].value),
              Math.abs(i[i.length - 1].value)
            );
            (n < 1e-4 || n > 1e15) && (r = "scientific"),
              Math.abs(
                (t =
                  i.length > 3
                    ? i[2].value - i[1].value
                    : i[1].value - i[0].value)
              ) >= 1 &&
                e !== Math.floor(e) &&
                (t = e - Math.floor(e)),
              (s = t);
          }
          let a = ef(Math.abs(s)),
            l = isNaN(a) ? 1 : Math.max(Math.min(-1 * Math.floor(a), 20), 0),
            o = {
              notation: r,
              minimumFractionDigits: l,
              maximumFractionDigits: l,
            };
          return Object.assign(o, this.options.ticks.format), e3(e, n, o);
        },
        logarithmic(e, t, i) {
          return 0 === e
            ? "0"
            : [1, 2, 3, 5, 10, 15].includes(
                i[t].significand || e / Math.pow(10, Math.floor(ef(e)))
              ) || t > 0.8 * i.length
            ? e4.numeric.call(this, e, t, i)
            : "";
        },
      };
      var e9 = { formatters: e4 };
      let e6 = Object.create(null),
        e7 = Object.create(null);
      function te(e, t) {
        if (!t) return e;
        let i = t.split(".");
        for (let t = 0, r = i.length; t < r; ++t) {
          let r = i[t];
          e = e[r] || (e[r] = Object.create(null));
        }
        return e;
      }
      function tt(e, t, i) {
        return "string" == typeof t ? Z(te(e, t), i) : Z(te(e, ""), t);
      }
      class ti {
        constructor(e, t) {
          (this.animation = void 0),
            (this.backgroundColor = "rgba(0,0,0,0.1)"),
            (this.borderColor = "rgba(0,0,0,0.1)"),
            (this.color = "#666"),
            (this.datasets = {}),
            (this.devicePixelRatio = (e) =>
              e.chart.platform.getDevicePixelRatio()),
            (this.elements = {}),
            (this.events = [
              "mousemove",
              "mouseout",
              "click",
              "touchstart",
              "touchmove",
            ]),
            (this.font = {
              family: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
              size: 12,
              style: "normal",
              lineHeight: 1.2,
              weight: null,
            }),
            (this.hover = {}),
            (this.hoverBackgroundColor = (e, t) => e1(t.backgroundColor)),
            (this.hoverBorderColor = (e, t) => e1(t.borderColor)),
            (this.hoverColor = (e, t) => e1(t.color)),
            (this.indexAxis = "x"),
            (this.interaction = {
              mode: "nearest",
              intersect: !0,
              includeInvisible: !1,
            }),
            (this.maintainAspectRatio = !0),
            (this.onHover = null),
            (this.onClick = null),
            (this.parsing = !0),
            (this.plugins = {}),
            (this.responsive = !0),
            (this.scale = void 0),
            (this.scales = {}),
            (this.showLine = !0),
            (this.drawActiveElementsOnTop = !0),
            this.describe(e),
            this.apply(t);
        }
        set(e, t) {
          return tt(this, e, t);
        }
        get(e) {
          return te(this, e);
        }
        describe(e, t) {
          return tt(e7, e, t);
        }
        override(e, t) {
          return tt(e6, e, t);
        }
        route(e, t, i, r) {
          let n = te(this, e),
            s = te(this, i),
            a = "_" + t;
          Object.defineProperties(n, {
            [a]: { value: n[t], writable: !0 },
            [t]: {
              enumerable: !0,
              get() {
                let e = this[a],
                  t = s[r];
                return $(e) ? Object.assign({}, t, e) : F(e, t);
              },
              set(e) {
                this[a] = e;
              },
            },
          });
        }
        apply(e) {
          e.forEach((e) => e(this));
        }
      }
      var tr = new ti(
        {
          _scriptable: (e) => !e.startsWith("on"),
          _indexable: (e) => "events" !== e,
          hover: { _fallback: "interaction" },
          interaction: { _scriptable: !1, _indexable: !1 },
        },
        [
          function (e) {
            e.set("animation", {
              delay: void 0,
              duration: 1e3,
              easing: "easeOutQuart",
              fn: void 0,
              from: void 0,
              loop: void 0,
              to: void 0,
              type: void 0,
            }),
              e.describe("animation", {
                _fallback: !1,
                _indexable: !1,
                _scriptable: (e) =>
                  "onProgress" !== e && "onComplete" !== e && "fn" !== e,
              }),
              e.set("animations", {
                colors: { type: "color", properties: e5 },
                numbers: { type: "number", properties: e2 },
              }),
              e.describe("animations", { _fallback: "animation" }),
              e.set("transitions", {
                active: { animation: { duration: 400 } },
                resize: { animation: { duration: 0 } },
                show: {
                  animations: {
                    colors: { from: "transparent" },
                    visible: { type: "boolean", duration: 0 },
                  },
                },
                hide: {
                  animations: {
                    colors: { to: "transparent" },
                    visible: {
                      type: "boolean",
                      easing: "linear",
                      fn: (e) => 0 | e,
                    },
                  },
                },
              });
          },
          function (e) {
            e.set("layout", {
              autoPadding: !0,
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
            });
          },
          function (e) {
            e.set("scale", {
              display: !0,
              offset: !1,
              reverse: !1,
              beginAtZero: !1,
              bounds: "ticks",
              clip: !0,
              grace: 0,
              grid: {
                display: !0,
                lineWidth: 1,
                drawOnChartArea: !0,
                drawTicks: !0,
                tickLength: 8,
                tickWidth: (e, t) => t.lineWidth,
                tickColor: (e, t) => t.color,
                offset: !1,
              },
              border: { display: !0, dash: [], dashOffset: 0, width: 1 },
              title: { display: !1, text: "", padding: { top: 4, bottom: 4 } },
              ticks: {
                minRotation: 0,
                maxRotation: 50,
                mirror: !1,
                textStrokeWidth: 0,
                textStrokeColor: "",
                padding: 3,
                display: !0,
                autoSkip: !0,
                autoSkipPadding: 3,
                labelOffset: 0,
                callback: e9.formatters.values,
                minor: {},
                major: {},
                align: "center",
                crossAlign: "near",
                showLabelBackdrop: !1,
                backdropColor: "rgba(255, 255, 255, 0.75)",
                backdropPadding: 2,
              },
            }),
              e.route("scale.ticks", "color", "", "color"),
              e.route("scale.grid", "color", "", "borderColor"),
              e.route("scale.border", "color", "", "borderColor"),
              e.route("scale.title", "color", "", "color"),
              e.describe("scale", {
                _fallback: !1,
                _scriptable: (e) =>
                  !e.startsWith("before") &&
                  !e.startsWith("after") &&
                  "callback" !== e &&
                  "parser" !== e,
                _indexable: (e) =>
                  "borderDash" !== e && "tickBorderDash" !== e && "dash" !== e,
              }),
              e.describe("scales", { _fallback: "scale" }),
              e.describe("scale.ticks", {
                _scriptable: (e) => "backdropPadding" !== e && "callback" !== e,
                _indexable: (e) => "backdropPadding" !== e,
              });
          },
        ]
      );
      function tn(e, t, i, r, n) {
        let s = t[n];
        return (
          s || ((s = t[n] = e.measureText(n).width), i.push(n)),
          s > r && (r = s),
          r
        );
      }
      function ts(e, t, i, r) {
        let n, s, a, l, o;
        let d = ((r = r || {}).data = r.data || {}),
          c = (r.garbageCollect = r.garbageCollect || []);
        r.font !== t &&
          ((d = r.data = {}), (c = r.garbageCollect = []), (r.font = t)),
          e.save(),
          (e.font = t);
        let u = 0,
          h = i.length;
        for (n = 0; n < h; n++)
          if (null == (l = i[n]) || D(l)) {
            if (D(l))
              for (s = 0, a = l.length; s < a; s++)
                null == (o = l[s]) || D(o) || (u = tn(e, d, c, u, o));
          } else u = tn(e, d, c, u, l);
        e.restore();
        let p = c.length / 2;
        if (p > i.length) {
          for (n = 0; n < p; n++) delete d[c[n]];
          c.splice(0, p);
        }
        return u;
      }
      function ta(e, t, i) {
        let r = e.currentDevicePixelRatio,
          n = 0 !== i ? Math.max(i / 2, 0.5) : 0;
        return Math.round((t - n) * r) / r + n;
      }
      function tl(e, t) {
        (t || e) &&
          ((t = t || e.getContext("2d")).save(),
          t.resetTransform(),
          t.clearRect(0, 0, e.width, e.height),
          t.restore());
      }
      function to(e, t, i, r) {
        td(e, t, i, r, null);
      }
      function td(e, t, i, r, n) {
        let s, a, l, o, d, c, u, h;
        let p = t.pointStyle,
          f = t.rotation,
          m = t.radius,
          g = (f || 0) * ec;
        if (
          p &&
          "object" == typeof p &&
          ("[object HTMLImageElement]" === (s = p.toString()) ||
            "[object HTMLCanvasElement]" === s)
        ) {
          e.save(),
            e.translate(i, r),
            e.rotate(g),
            e.drawImage(p, -p.width / 2, -p.height / 2, p.width, p.height),
            e.restore();
          return;
        }
        if (!isNaN(m) && !(m <= 0)) {
          switch ((e.beginPath(), p)) {
            default:
              n ? e.ellipse(i, r, n / 2, m, 0, 0, el) : e.arc(i, r, m, 0, el),
                e.closePath();
              break;
            case "triangle":
              (c = n ? n / 2 : m),
                e.moveTo(i + Math.sin(g) * c, r - Math.cos(g) * m),
                (g += ep),
                e.lineTo(i + Math.sin(g) * c, r - Math.cos(g) * m),
                (g += ep),
                e.lineTo(i + Math.sin(g) * c, r - Math.cos(g) * m),
                e.closePath();
              break;
            case "rectRounded":
              (d = 0.516 * m),
                (a = Math.cos(g + eh) * (o = m - d)),
                (u = Math.cos(g + eh) * (n ? n / 2 - d : o)),
                (l = Math.sin(g + eh) * o),
                (h = Math.sin(g + eh) * (n ? n / 2 - d : o)),
                e.arc(i - u, r - l, d, g - ea, g - eu),
                e.arc(i + h, r - a, d, g - eu, g),
                e.arc(i + u, r + l, d, g, g + eu),
                e.arc(i - h, r + a, d, g + eu, g + ea),
                e.closePath();
              break;
            case "rect":
              if (!f) {
                (o = Math.SQRT1_2 * m),
                  (c = n ? n / 2 : o),
                  e.rect(i - c, r - o, 2 * c, 2 * o);
                break;
              }
              g += eh;
            case "rectRot":
              (u = Math.cos(g) * (n ? n / 2 : m)),
                (a = Math.cos(g) * m),
                (l = Math.sin(g) * m),
                (h = Math.sin(g) * (n ? n / 2 : m)),
                e.moveTo(i - u, r - l),
                e.lineTo(i + h, r - a),
                e.lineTo(i + u, r + l),
                e.lineTo(i - h, r + a),
                e.closePath();
              break;
            case "crossRot":
              g += eh;
            case "cross":
              (u = Math.cos(g) * (n ? n / 2 : m)),
                (a = Math.cos(g) * m),
                (l = Math.sin(g) * m),
                (h = Math.sin(g) * (n ? n / 2 : m)),
                e.moveTo(i - u, r - l),
                e.lineTo(i + u, r + l),
                e.moveTo(i + h, r - a),
                e.lineTo(i - h, r + a);
              break;
            case "star":
              (u = Math.cos(g) * (n ? n / 2 : m)),
                (a = Math.cos(g) * m),
                (l = Math.sin(g) * m),
                (h = Math.sin(g) * (n ? n / 2 : m)),
                e.moveTo(i - u, r - l),
                e.lineTo(i + u, r + l),
                e.moveTo(i + h, r - a),
                e.lineTo(i - h, r + a),
                (g += eh),
                (u = Math.cos(g) * (n ? n / 2 : m)),
                (a = Math.cos(g) * m),
                (l = Math.sin(g) * m),
                (h = Math.sin(g) * (n ? n / 2 : m)),
                e.moveTo(i - u, r - l),
                e.lineTo(i + u, r + l),
                e.moveTo(i + h, r - a),
                e.lineTo(i - h, r + a);
              break;
            case "line":
              (a = n ? n / 2 : Math.cos(g) * m),
                (l = Math.sin(g) * m),
                e.moveTo(i - a, r - l),
                e.lineTo(i + a, r + l);
              break;
            case "dash":
              e.moveTo(i, r),
                e.lineTo(
                  i + Math.cos(g) * (n ? n / 2 : m),
                  r + Math.sin(g) * m
                );
              break;
            case !1:
              e.closePath();
          }
          e.fill(), t.borderWidth > 0 && e.stroke();
        }
      }
      function tc(e, t, i) {
        return (
          (i = i || 0.5),
          !t ||
            (e &&
              e.x > t.left - i &&
              e.x < t.right + i &&
              e.y > t.top - i &&
              e.y < t.bottom + i)
        );
      }
      function tu(e, t) {
        e.save(),
          e.beginPath(),
          e.rect(t.left, t.top, t.right - t.left, t.bottom - t.top),
          e.clip();
      }
      function th(e) {
        e.restore();
      }
      function tp(e, t, i, r, n) {
        if (!t) return e.lineTo(i.x, i.y);
        if ("middle" === n) {
          let r = (t.x + i.x) / 2;
          e.lineTo(r, t.y), e.lineTo(r, i.y);
        } else ("after" === n) != !!r ? e.lineTo(t.x, i.y) : e.lineTo(i.x, t.y);
        e.lineTo(i.x, i.y);
      }
      function tf(e, t, i, r) {
        if (!t) return e.lineTo(i.x, i.y);
        e.bezierCurveTo(
          r ? t.cp1x : t.cp2x,
          r ? t.cp1y : t.cp2y,
          r ? i.cp2x : i.cp1x,
          r ? i.cp2y : i.cp1y,
          i.x,
          i.y
        );
      }
      function tm(e, t, i, r, n, s = {}) {
        let a, l;
        let o = D(t) ? t : [t],
          d = s.strokeWidth > 0 && "" !== s.strokeColor;
        for (
          e.save(),
            e.font = n.string,
            s.translation && e.translate(s.translation[0], s.translation[1]),
            R(s.rotation) || e.rotate(s.rotation),
            s.color && (e.fillStyle = s.color),
            s.textAlign && (e.textAlign = s.textAlign),
            s.textBaseline && (e.textBaseline = s.textBaseline),
            a = 0;
          a < o.length;
          ++a
        )
          (l = o[a]),
            s.backdrop &&
              (function (e, t) {
                let i = e.fillStyle;
                (e.fillStyle = t.color),
                  e.fillRect(t.left, t.top, t.width, t.height),
                  (e.fillStyle = i);
              })(e, s.backdrop),
            d &&
              (s.strokeColor && (e.strokeStyle = s.strokeColor),
              R(s.strokeWidth) || (e.lineWidth = s.strokeWidth),
              e.strokeText(l, i, r, s.maxWidth)),
            e.fillText(l, i, r, s.maxWidth),
            (function (e, t, i, r, n) {
              if (n.strikethrough || n.underline) {
                let s = e.measureText(r),
                  a = t - s.actualBoundingBoxLeft,
                  l = t + s.actualBoundingBoxRight,
                  o = i - s.actualBoundingBoxAscent,
                  d = i + s.actualBoundingBoxDescent,
                  c = n.strikethrough ? (o + d) / 2 : d;
                (e.strokeStyle = e.fillStyle),
                  e.beginPath(),
                  (e.lineWidth = n.decorationWidth || 2),
                  e.moveTo(a, c),
                  e.lineTo(l, c),
                  e.stroke();
              }
            })(e, i, r, l, s),
            (r += Number(n.lineHeight));
        e.restore();
      }
      function tg(e, t) {
        let { x: i, y: r, w: n, h: s, radius: a } = t;
        e.arc(i + a.topLeft, r + a.topLeft, a.topLeft, 1.5 * ea, ea, !0),
          e.lineTo(i, r + s - a.bottomLeft),
          e.arc(
            i + a.bottomLeft,
            r + s - a.bottomLeft,
            a.bottomLeft,
            ea,
            eu,
            !0
          ),
          e.lineTo(i + n - a.bottomRight, r + s),
          e.arc(
            i + n - a.bottomRight,
            r + s - a.bottomRight,
            a.bottomRight,
            eu,
            0,
            !0
          ),
          e.lineTo(i + n, r + a.topRight),
          e.arc(i + n - a.topRight, r + a.topRight, a.topRight, 0, -eu, !0),
          e.lineTo(i + a.topLeft, r);
      }
      let tv = /^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/,
        tb =
          /^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/,
        tw = (e) => +e || 0;
      function ty(e, t) {
        let i = {},
          r = $(t),
          n = r ? Object.keys(t) : t,
          s = $(e) ? (r ? (i) => F(e[i], e[t[i]]) : (t) => e[t]) : () => e;
        for (let e of n) i[e] = tw(s(e));
        return i;
      }
      function tx(e) {
        return ty(e, { top: "y", right: "x", bottom: "y", left: "x" });
      }
      function tS(e) {
        return ty(e, ["topLeft", "topRight", "bottomLeft", "bottomRight"]);
      }
      function tE(e) {
        let t = tx(e);
        return (t.width = t.left + t.right), (t.height = t.top + t.bottom), t;
      }
      function tT(e, t) {
        (e = e || {}), (t = t || tr.font);
        let i = F(e.size, t.size);
        "string" == typeof i && (i = parseInt(i, 10));
        let r = F(e.style, t.style);
        r &&
          !("" + r).match(tb) &&
          (console.warn('Invalid font style specified: "' + r + '"'),
          (r = void 0));
        let n = {
          family: F(e.family, t.family),
          lineHeight: (function (e, t) {
            let i = ("" + e).match(tv);
            if (!i || "normal" === i[1]) return 1.2 * t;
            switch (((e = +i[2]), i[3])) {
              case "px":
                return e;
              case "%":
                e /= 100;
            }
            return t * e;
          })(F(e.lineHeight, t.lineHeight), i),
          size: i,
          style: r,
          weight: F(e.weight, t.weight),
          string: "",
        };
        return (
          (n.string =
            !n || R(n.size) || R(n.family)
              ? null
              : (n.style ? n.style + " " : "") +
                (n.weight ? n.weight + " " : "") +
                n.size +
                "px " +
                n.family),
          n
        );
      }
      function tM(e, t, i, r) {
        let n,
          s,
          a,
          l = !0;
        for (n = 0, s = e.length; n < s; ++n)
          if (
            void 0 !== (a = e[n]) &&
            (void 0 !== t && "function" == typeof a && ((a = a(t)), (l = !1)),
            void 0 !== i && D(a) && ((a = a[i % a.length]), (l = !1)),
            void 0 !== a)
          )
            return r && !l && (r.cacheable = !1), a;
      }
      function tC(e, t, i) {
        let { min: r, max: n } = e,
          s = W(t, (n - r) / 2),
          a = (e, t) => (i && 0 === e ? 0 : e + t);
        return { min: a(r, -Math.abs(s)), max: a(n, s) };
      }
      function tk(e, t) {
        return Object.assign(Object.create(e), t);
      }
      function tP(e, t = [""], i, r, n = () => e[0]) {
        let s = i || e;
        return (
          void 0 === r && (r = tR("_fallback", e)),
          new Proxy(
            {
              [Symbol.toStringTag]: "Object",
              _cacheable: !0,
              _scopes: e,
              _rootScopes: s,
              _fallback: r,
              _getTarget: n,
              override: (i) => tP([i, ...e], t, s, r),
            },
            {
              deleteProperty: (t, i) => (
                delete t[i], delete t._keys, delete e[0][i], !0
              ),
              get: (i, r) =>
                tI(i, r, () =>
                  (function (e, t, i, r) {
                    let n;
                    for (let s of t)
                      if (void 0 !== (n = tR(t_(s, e), i)))
                        return tL(e, n) ? tz(i, r, e, n) : n;
                  })(r, t, e, i)
                ),
              getOwnPropertyDescriptor: (e, t) =>
                Reflect.getOwnPropertyDescriptor(e._scopes[0], t),
              getPrototypeOf: () => Reflect.getPrototypeOf(e[0]),
              has: (e, t) => tD(e).includes(t),
              ownKeys: (e) => tD(e),
              set(e, t, i) {
                let r = e._storage || (e._storage = n());
                return (e[t] = r[t] = i), delete e._keys, !0;
              },
            }
          )
        );
      }
      function tO(e, t = { scriptable: !0, indexable: !0 }) {
        let {
          _scriptable: i = t.scriptable,
          _indexable: r = t.indexable,
          _allKeys: n = t.allKeys,
        } = e;
        return {
          allKeys: n,
          scriptable: i,
          indexable: r,
          isScriptable: er(i) ? i : () => i,
          isIndexable: er(r) ? r : () => r,
        };
      }
      let t_ = (e, t) => (e ? e + et(t) : t),
        tL = (e, t) =>
          $(t) &&
          "adapters" !== e &&
          (null === Object.getPrototypeOf(t) || t.constructor === Object);
      function tI(e, t, i) {
        if (Object.prototype.hasOwnProperty.call(e, t) || "constructor" === t)
          return e[t];
        let r = i();
        return (e[t] = r), r;
      }
      let tA = (e, t) =>
        !0 === e ? t : "string" == typeof e ? ee(t, e) : void 0;
      function tz(e, t, i, r) {
        var n;
        let s = t._rootScopes,
          a = er((n = t._fallback)) ? n(i, r) : n,
          l = [...e, ...s],
          o = new Set();
        o.add(r);
        let d = tN(o, l, i, a || i, r);
        return (
          null !== d &&
          (void 0 === a || a === i || null !== (d = tN(o, l, a, d, r))) &&
          tP(Array.from(o), [""], s, a, () =>
            (function (e, t, i) {
              let r = e._getTarget();
              t in r || (r[t] = {});
              let n = r[t];
              return D(n) && $(i) ? i : n || {};
            })(t, i, r)
          )
        );
      }
      function tN(e, t, i, r, n) {
        for (; i; )
          i = (function (e, t, i, r, n) {
            for (let a of t) {
              let t = tA(i, a);
              if (t) {
                var s;
                e.add(t);
                let a = er((s = t._fallback)) ? s(i, n) : s;
                if (void 0 !== a && a !== i && a !== r) return a;
              } else if (!1 === t && void 0 !== r && i !== r) return null;
            }
            return !1;
          })(e, t, i, r, n);
        return i;
      }
      function tR(e, t) {
        for (let i of t) {
          if (!i) continue;
          let t = i[e];
          if (void 0 !== t) return t;
        }
      }
      function tD(e) {
        let t = e._keys;
        return (
          t ||
            (t = e._keys =
              (function (e) {
                let t = new Set();
                for (let i of e)
                  for (let e of Object.keys(i).filter(
                    (e) => !e.startsWith("_")
                  ))
                    t.add(e);
                return Array.from(t);
              })(e._scopes)),
          t
        );
      }
      function t$(e, t, i, r) {
        let n, s, a;
        let { iScale: l } = e,
          { key: o = "r" } = this._parsing,
          d = Array(r);
        for (n = 0; n < r; ++n)
          (a = t[(s = n + i)]), (d[n] = { r: l.parse(ee(a, o), s) });
        return d;
      }
      let tj = Number.EPSILON || 1e-14,
        tB = (e, t) => t < e.length && !e[t].skip && e[t],
        tF = (e) => ("x" === e ? "y" : "x");
      function tH(e, t, i) {
        return Math.max(Math.min(e, i), t);
      }
      function tW(e, t, i, r, n) {
        let s, a, l, o;
        if (
          (t.spanGaps && (e = e.filter((e) => !e.skip)),
          "monotone" === t.cubicInterpolationMode)
        )
          !(function (e, t = "x") {
            let i, r, n;
            let s = tF(t),
              a = e.length,
              l = Array(a).fill(0),
              o = Array(a),
              d = tB(e, 0);
            for (i = 0; i < a; ++i)
              if (((r = n), (n = d), (d = tB(e, i + 1)), n)) {
                if (d) {
                  let e = d[t] - n[t];
                  l[i] = 0 !== e ? (d[s] - n[s]) / e : 0;
                }
                o[i] = r
                  ? d
                    ? em(l[i - 1]) !== em(l[i])
                      ? 0
                      : (l[i - 1] + l[i]) / 2
                    : l[i - 1]
                  : l[i];
              }
            !(function (e, t, i) {
              let r, n, s, a, l;
              let o = e.length,
                d = tB(e, 0);
              for (let c = 0; c < o - 1; ++c)
                if (((l = d), (d = tB(e, c + 1)), l && d)) {
                  if (eg(t[c], 0, tj)) {
                    i[c] = i[c + 1] = 0;
                    continue;
                  }
                  (a =
                    Math.pow((r = i[c] / t[c]), 2) +
                    Math.pow((n = i[c + 1] / t[c]), 2)) <= 9 ||
                    ((s = 3 / Math.sqrt(a)),
                    (i[c] = r * s * t[c]),
                    (i[c + 1] = n * s * t[c]));
                }
            })(e, l, o),
              (function (e, t, i = "x") {
                let r, n, s;
                let a = tF(i),
                  l = e.length,
                  o = tB(e, 0);
                for (let d = 0; d < l; ++d) {
                  if (((n = s), (s = o), (o = tB(e, d + 1)), !s)) continue;
                  let l = s[i],
                    c = s[a];
                  n &&
                    ((r = (l - n[i]) / 3),
                    (s[`cp1${i}`] = l - r),
                    (s[`cp1${a}`] = c - r * t[d])),
                    o &&
                      ((r = (o[i] - l) / 3),
                      (s[`cp2${i}`] = l + r),
                      (s[`cp2${a}`] = c + r * t[d]));
                }
              })(e, o, t);
          })(e, n);
        else {
          let i = r ? e[e.length - 1] : e[0];
          for (s = 0, a = e.length; s < a; ++s)
            (o = (function (e, t, i, r) {
              let n = e.skip ? t : e,
                s = i.skip ? t : i,
                a = eC(t, n),
                l = eC(s, t),
                o = a / (a + l),
                d = l / (a + l);
              (o = isNaN(o) ? 0 : o), (d = isNaN(d) ? 0 : d);
              let c = r * o,
                u = r * d;
              return {
                previous: {
                  x: t.x - c * (s.x - n.x),
                  y: t.y - c * (s.y - n.y),
                },
                next: { x: t.x + u * (s.x - n.x), y: t.y + u * (s.y - n.y) },
              };
            })(
              i,
              (l = e[s]),
              e[Math.min(s + 1, a - (r ? 0 : 1)) % a],
              t.tension
            )),
              (l.cp1x = o.previous.x),
              (l.cp1y = o.previous.y),
              (l.cp2x = o.next.x),
              (l.cp2y = o.next.y),
              (i = l);
        }
        t.capBezierPoints &&
          (function (e, t) {
            let i, r, n, s, a;
            let l = tc(e[0], t);
            for (i = 0, r = e.length; i < r; ++i)
              (a = s),
                (s = l),
                (l = i < r - 1 && tc(e[i + 1], t)),
                s &&
                  ((n = e[i]),
                  a &&
                    ((n.cp1x = tH(n.cp1x, t.left, t.right)),
                    (n.cp1y = tH(n.cp1y, t.top, t.bottom))),
                  l &&
                    ((n.cp2x = tH(n.cp2x, t.left, t.right)),
                    (n.cp2y = tH(n.cp2y, t.top, t.bottom))));
          })(e, i);
      }
      function tV() {
        return "undefined" != typeof window && "undefined" != typeof document;
      }
      function tG(e) {
        let t = e.parentNode;
        return t && "[object ShadowRoot]" === t.toString() && (t = t.host), t;
      }
      function tq(e, t, i) {
        let r;
        return (
          "string" == typeof e
            ? ((r = parseInt(e, 10)),
              -1 !== e.indexOf("%") && (r = (r / 100) * t.parentNode[i]))
            : (r = e),
          r
        );
      }
      let tY = (e) => e.ownerDocument.defaultView.getComputedStyle(e, null),
        tX = ["top", "right", "bottom", "left"];
      function tU(e, t, i) {
        let r = {};
        i = i ? "-" + i : "";
        for (let n = 0; n < 4; n++) {
          let s = tX[n];
          r[s] = parseFloat(e[t + "-" + s + i]) || 0;
        }
        return (r.width = r.left + r.right), (r.height = r.top + r.bottom), r;
      }
      let tZ = (e, t, i) => (e > 0 || t > 0) && (!i || !i.shadowRoot);
      function tK(e, t) {
        if ("native" in e) return e;
        let { canvas: i, currentDevicePixelRatio: r } = t,
          n = tY(i),
          s = "border-box" === n.boxSizing,
          a = tU(n, "padding"),
          l = tU(n, "border", "width"),
          {
            x: o,
            y: d,
            box: c,
          } = (function (e, t) {
            let i, r;
            let n = e.touches,
              s = n && n.length ? n[0] : e,
              { offsetX: a, offsetY: l } = s,
              o = !1;
            if (tZ(a, l, e.target)) (i = a), (r = l);
            else {
              let e = t.getBoundingClientRect();
              (i = s.clientX - e.left), (r = s.clientY - e.top), (o = !0);
            }
            return { x: i, y: r, box: o };
          })(e, i),
          u = a.left + (c && l.left),
          h = a.top + (c && l.top),
          { width: p, height: f } = t;
        return (
          s && ((p -= a.width + l.width), (f -= a.height + l.height)),
          {
            x: Math.round((((o - u) / p) * i.width) / r),
            y: Math.round((((d - h) / f) * i.height) / r),
          }
        );
      }
      let tQ = (e) => Math.round(10 * e) / 10;
      function tJ(e, t, i, r) {
        let n = tY(e),
          s = tU(n, "margin"),
          a = tq(n.maxWidth, e, "clientWidth") || ed,
          l = tq(n.maxHeight, e, "clientHeight") || ed,
          o = (function (e, t, i) {
            let r, n;
            if (void 0 === t || void 0 === i) {
              let s = e && tG(e);
              if (s) {
                let e = s.getBoundingClientRect(),
                  a = tY(s),
                  l = tU(a, "border", "width"),
                  o = tU(a, "padding");
                (t = e.width - o.width - l.width),
                  (i = e.height - o.height - l.height),
                  (r = tq(a.maxWidth, s, "clientWidth")),
                  (n = tq(a.maxHeight, s, "clientHeight"));
              } else (t = e.clientWidth), (i = e.clientHeight);
            }
            return {
              width: t,
              height: i,
              maxWidth: r || ed,
              maxHeight: n || ed,
            };
          })(e, t, i),
          { width: d, height: c } = o;
        if ("content-box" === n.boxSizing) {
          let e = tU(n, "border", "width"),
            t = tU(n, "padding");
          (d -= t.width + e.width), (c -= t.height + e.height);
        }
        return (
          (d = Math.max(0, d - s.width)),
          (c = Math.max(0, r ? d / r : c - s.height)),
          (d = tQ(Math.min(d, a, o.maxWidth))),
          (c = tQ(Math.min(c, l, o.maxHeight))),
          d && !c && (c = tQ(d / 2)),
          (void 0 !== t || void 0 !== i) &&
            r &&
            o.height &&
            c > o.height &&
            (d = tQ(Math.floor((c = o.height) * r))),
          { width: d, height: c }
        );
      }
      function t0(e, t, i) {
        let r = t || 1,
          n = Math.floor(e.height * r),
          s = Math.floor(e.width * r);
        (e.height = Math.floor(e.height)), (e.width = Math.floor(e.width));
        let a = e.canvas;
        return (
          a.style &&
            (i || (!a.style.height && !a.style.width)) &&
            ((a.style.height = `${e.height}px`),
            (a.style.width = `${e.width}px`)),
          (e.currentDevicePixelRatio !== r ||
            a.height !== n ||
            a.width !== s) &&
            ((e.currentDevicePixelRatio = r),
            (a.height = n),
            (a.width = s),
            e.ctx.setTransform(r, 0, 0, r, 0, 0),
            !0)
        );
      }
      let t1 = (function () {
        let e = !1;
        try {
          let t = {
            get passive() {
              return (e = !0), !1;
            },
          };
          tV() &&
            (window.addEventListener("test", null, t),
            window.removeEventListener("test", null, t));
        } catch (e) {}
        return e;
      })();
      function t2(e, t) {
        let i = tY(e).getPropertyValue(t),
          r = i && i.match(/^(\d+)(\.\d+)?px$/);
        return r ? +r[1] : void 0;
      }
      function t5(e, t, i, r) {
        return { x: e.x + i * (t.x - e.x), y: e.y + i * (t.y - e.y) };
      }
      function t8(e, t, i, r) {
        return {
          x: e.x + i * (t.x - e.x),
          y:
            "middle" === r
              ? i < 0.5
                ? e.y
                : t.y
              : "after" === r
              ? i < 1
                ? e.y
                : t.y
              : i > 0
              ? t.y
              : e.y,
        };
      }
      function t3(e, t, i, r) {
        let n = { x: e.cp2x, y: e.cp2y },
          s = { x: t.cp1x, y: t.cp1y },
          a = t5(e, n, i),
          l = t5(n, s, i),
          o = t5(s, t, i),
          d = t5(a, l, i),
          c = t5(l, o, i);
        return t5(d, c, i);
      }
      function t4(e, t, i) {
        var r;
        return e
          ? ((r = i),
            {
              x: (e) => t + t + r - e,
              setWidth(e) {
                r = e;
              },
              textAlign: (e) =>
                "center" === e ? e : "right" === e ? "left" : "right",
              xPlus: (e, t) => e - t,
              leftForLtr: (e, t) => e - t,
            })
          : {
              x: (e) => e,
              setWidth(e) {},
              textAlign: (e) => e,
              xPlus: (e, t) => e + t,
              leftForLtr: (e, t) => e,
            };
      }
      function t9(e, t) {
        let i, r;
        ("ltr" === t || "rtl" === t) &&
          ((r = [
            (i = e.canvas.style).getPropertyValue("direction"),
            i.getPropertyPriority("direction"),
          ]),
          i.setProperty("direction", t, "important"),
          (e.prevTextDirection = r));
      }
      function t6(e, t) {
        void 0 !== t &&
          (delete e.prevTextDirection,
          e.canvas.style.setProperty("direction", t[0], t[1]));
      }
      function t7(e) {
        return "angle" === e
          ? { between: eO, compare: ek, normalize: eP }
          : { between: eI, compare: (e, t) => e - t, normalize: (e) => e };
      }
      function ie({ start: e, end: t, count: i, loop: r, style: n }) {
        return {
          start: e % i,
          end: t % i,
          loop: r && (t - e + 1) % i == 0,
          style: n,
        };
      }
      function it(e, t, i) {
        let r, n, s;
        if (!i) return [e];
        let { property: a, start: l, end: o } = i,
          d = t.length,
          { compare: c, between: u, normalize: h } = t7(a),
          {
            start: p,
            end: f,
            loop: m,
            style: g,
          } = (function (e, t, i) {
            let r;
            let { property: n, start: s, end: a } = i,
              { between: l, normalize: o } = t7(n),
              d = t.length,
              { start: c, end: u, loop: h } = e;
            if (h) {
              for (c += d, u += d, r = 0; r < d && l(o(t[c % d][n]), s, a); ++r)
                c--, u--;
              (c %= d), (u %= d);
            }
            return (
              u < c && (u += d), { start: c, end: u, loop: h, style: e.style }
            );
          })(e, t, i),
          v = [],
          b = !1,
          w = null,
          y = () => u(l, s, r) && 0 !== c(l, s),
          x = () => 0 === c(o, r) || u(o, s, r),
          S = () => b || y(),
          E = () => !b || x();
        for (let e = p, i = p; e <= f; ++e)
          (n = t[e % d]).skip ||
            (r = h(n[a])) === s ||
            ((b = u(r, l, o)),
            null === w && S() && (w = 0 === c(r, l) ? e : i),
            null !== w &&
              E() &&
              (v.push(ie({ start: w, end: e, loop: m, count: d, style: g })),
              (w = null)),
            (i = e),
            (s = r));
        return (
          null !== w &&
            v.push(ie({ start: w, end: f, loop: m, count: d, style: g })),
          v
        );
      }
      function ii(e, t) {
        let i = [],
          r = e.segments;
        for (let n = 0; n < r.length; n++) {
          let s = it(r[n], e.points, t);
          s.length && i.push(...s);
        }
        return i;
      }
      function ir(e, t) {
        let i = e.points,
          r = e.options.spanGaps,
          n = i.length;
        if (!n) return [];
        let s = !!e._loop,
          { start: a, end: l } = (function (e, t, i, r) {
            let n = 0,
              s = t - 1;
            if (i && !r) for (; n < t && !e[n].skip; ) n++;
            for (; n < t && e[n].skip; ) n++;
            for (n %= t, i && (s += n); s > n && e[s % t].skip; ) s--;
            return { start: n, end: (s %= t) };
          })(i, n, s, r);
        if (!0 === r) return is(e, [{ start: a, end: l, loop: s }], i, t);
        let o = l < a ? l + n : l,
          d = !!e._fullLoop && 0 === a && l === n - 1;
        return is(
          e,
          (function (e, t, i, r) {
            let n;
            let s = e.length,
              a = [],
              l = t,
              o = e[t];
            for (n = t + 1; n <= i; ++n) {
              let i = e[n % s];
              i.skip || i.stop
                ? o.skip ||
                  ((r = !1),
                  a.push({ start: t % s, end: (n - 1) % s, loop: r }),
                  (t = l = i.stop ? n : null))
                : ((l = n), o.skip && (t = n)),
                (o = i);
            }
            return (
              null !== l && a.push({ start: t % s, end: l % s, loop: r }), a
            );
          })(i, a, o, d),
          i,
          t
        );
      }
      function is(e, t, i, r) {
        return r && r.setContext && i
          ? (function (e, t, i, r) {
              let n = e._chart.getContext(),
                s = ia(e.options),
                {
                  _datasetIndex: a,
                  options: { spanGaps: l },
                } = e,
                o = i.length,
                d = [],
                c = s,
                u = t[0].start,
                h = u;
              function p(e, t, r, n) {
                let s = l ? -1 : 1;
                if (e !== t) {
                  for (e += o; i[e % o].skip; ) e -= s;
                  for (; i[t % o].skip; ) t += s;
                  e % o != t % o &&
                    (d.push({ start: e % o, end: t % o, loop: r, style: n }),
                    (c = n),
                    (u = t % o));
                }
              }
              for (let e of t) {
                let t;
                let s = i[(u = l ? u : e.start) % o];
                for (h = u + 1; h <= e.end; h++) {
                  let l = i[h % o];
                  (function (e, t) {
                    if (!t) return !1;
                    let i = [],
                      r = function (e, t) {
                        return eJ(t)
                          ? (i.includes(t) || i.push(t), i.indexOf(t))
                          : t;
                      };
                    return JSON.stringify(e, r) !== JSON.stringify(t, r);
                  })(
                    (t = ia(
                      r.setContext(
                        tk(n, {
                          type: "segment",
                          p0: s,
                          p1: l,
                          p0DataIndex: (h - 1) % o,
                          p1DataIndex: h % o,
                          datasetIndex: a,
                        })
                      )
                    )),
                    c
                  ) && p(u, h - 1, e.loop, c),
                    (s = l),
                    (c = t);
                }
                u < h - 1 && p(u, h - 1, e.loop, c);
              }
              return d;
            })(e, t, i, r)
          : t;
      }
      function ia(e) {
        return {
          backgroundColor: e.backgroundColor,
          borderCapStyle: e.borderCapStyle,
          borderDash: e.borderDash,
          borderDashOffset: e.borderDashOffset,
          borderJoinStyle: e.borderJoinStyle,
          borderWidth: e.borderWidth,
          borderColor: e.borderColor,
        };
      }
    },
    2807: function (e, t, i) {
      "use strict";
      function r(e, t, i) {
        return Math.max(e, Math.min(t, i));
      }
      i.d(t, {
        ZP: function () {
          return m;
        },
      });
      var n = class {
          isRunning = !1;
          value = 0;
          from = 0;
          to = 0;
          currentTime = 0;
          lerp;
          duration;
          easing;
          onUpdate;
          advance(e) {
            if (!this.isRunning) return;
            let t = !1;
            if (this.duration && this.easing) {
              this.currentTime += e;
              let i = r(0, this.currentTime / this.duration, 1),
                n = (t = i >= 1) ? 1 : this.easing(i);
              this.value = this.from + (this.to - this.from) * n;
            } else if (this.lerp) {
              var i, n, s;
              (this.value =
                ((i = this.value),
                (n = this.to),
                (1 - (s = 1 - Math.exp(-(60 * this.lerp) * e))) * i + s * n)),
                Math.round(this.value) === this.to &&
                  ((this.value = this.to), (t = !0));
            } else (this.value = this.to), (t = !0);
            t && this.stop(), this.onUpdate?.(this.value, t);
          }
          stop() {
            this.isRunning = !1;
          }
          fromTo(
            e,
            t,
            { lerp: i, duration: r, easing: n, onStart: s, onUpdate: a }
          ) {
            (this.from = this.value = e),
              (this.to = t),
              (this.lerp = i),
              (this.duration = r),
              (this.easing = n),
              (this.currentTime = 0),
              (this.isRunning = !0),
              s?.(),
              (this.onUpdate = a);
          }
        },
        s = class {
          constructor(e, t, { autoResize: i = !0, debounce: r = 250 } = {}) {
            if (((this.wrapper = e), (this.content = t), i)) {
              var n;
              let e;
              (this.debouncedResize =
                ((n = this.resize),
                function (...t) {
                  let i = this;
                  clearTimeout(e),
                    (e = setTimeout(() => {
                      (e = void 0), n.apply(i, t);
                    }, r));
                })),
                this.wrapper instanceof Window
                  ? window.addEventListener("resize", this.debouncedResize, !1)
                  : ((this.wrapperResizeObserver = new ResizeObserver(
                      this.debouncedResize
                    )),
                    this.wrapperResizeObserver.observe(this.wrapper)),
                (this.contentResizeObserver = new ResizeObserver(
                  this.debouncedResize
                )),
                this.contentResizeObserver.observe(this.content);
            }
            this.resize();
          }
          width = 0;
          height = 0;
          scrollHeight = 0;
          scrollWidth = 0;
          debouncedResize;
          wrapperResizeObserver;
          contentResizeObserver;
          destroy() {
            this.wrapperResizeObserver?.disconnect(),
              this.contentResizeObserver?.disconnect(),
              this.wrapper === window &&
                this.debouncedResize &&
                window.removeEventListener("resize", this.debouncedResize, !1);
          }
          resize = () => {
            this.onWrapperResize(), this.onContentResize();
          };
          onWrapperResize = () => {
            this.wrapper instanceof Window
              ? ((this.width = window.innerWidth),
                (this.height = window.innerHeight))
              : ((this.width = this.wrapper.clientWidth),
                (this.height = this.wrapper.clientHeight));
          };
          onContentResize = () => {
            this.wrapper instanceof Window
              ? ((this.scrollHeight = this.content.scrollHeight),
                (this.scrollWidth = this.content.scrollWidth))
              : ((this.scrollHeight = this.wrapper.scrollHeight),
                (this.scrollWidth = this.wrapper.scrollWidth));
          };
          get limit() {
            return {
              x: this.scrollWidth - this.width,
              y: this.scrollHeight - this.height,
            };
          }
        },
        a = class {
          events = {};
          emit(e, ...t) {
            let i = this.events[e] || [];
            for (let e = 0, r = i.length; e < r; e++) i[e]?.(...t);
          }
          on(e, t) {
            return (
              this.events[e]?.push(t) || (this.events[e] = [t]),
              () => {
                this.events[e] = this.events[e]?.filter((e) => t !== e);
              }
            );
          }
          off(e, t) {
            this.events[e] = this.events[e]?.filter((e) => t !== e);
          }
          destroy() {
            this.events = {};
          }
        },
        l = 100 / 6,
        o = { passive: !1 },
        d = class {
          constructor(e, t = { wheelMultiplier: 1, touchMultiplier: 1 }) {
            (this.element = e),
              (this.options = t),
              window.addEventListener("resize", this.onWindowResize, !1),
              this.onWindowResize(),
              this.element.addEventListener("wheel", this.onWheel, o),
              this.element.addEventListener("touchstart", this.onTouchStart, o),
              this.element.addEventListener("touchmove", this.onTouchMove, o),
              this.element.addEventListener("touchend", this.onTouchEnd, o);
          }
          touchStart = { x: 0, y: 0 };
          lastDelta = { x: 0, y: 0 };
          window = { width: 0, height: 0 };
          emitter = new a();
          on(e, t) {
            return this.emitter.on(e, t);
          }
          destroy() {
            this.emitter.destroy(),
              window.removeEventListener("resize", this.onWindowResize, !1),
              this.element.removeEventListener("wheel", this.onWheel, o),
              this.element.removeEventListener(
                "touchstart",
                this.onTouchStart,
                o
              ),
              this.element.removeEventListener(
                "touchmove",
                this.onTouchMove,
                o
              ),
              this.element.removeEventListener("touchend", this.onTouchEnd, o);
          }
          onTouchStart = (e) => {
            let { clientX: t, clientY: i } = e.targetTouches
              ? e.targetTouches[0]
              : e;
            (this.touchStart.x = t),
              (this.touchStart.y = i),
              (this.lastDelta = { x: 0, y: 0 }),
              this.emitter.emit("scroll", { deltaX: 0, deltaY: 0, event: e });
          };
          onTouchMove = (e) => {
            let { clientX: t, clientY: i } = e.targetTouches
                ? e.targetTouches[0]
                : e,
              r = -(t - this.touchStart.x) * this.options.touchMultiplier,
              n = -(i - this.touchStart.y) * this.options.touchMultiplier;
            (this.touchStart.x = t),
              (this.touchStart.y = i),
              (this.lastDelta = { x: r, y: n }),
              this.emitter.emit("scroll", { deltaX: r, deltaY: n, event: e });
          };
          onTouchEnd = (e) => {
            this.emitter.emit("scroll", {
              deltaX: this.lastDelta.x,
              deltaY: this.lastDelta.y,
              event: e,
            });
          };
          onWheel = (e) => {
            let { deltaX: t, deltaY: i, deltaMode: r } = e,
              n = 1 === r ? l : 2 === r ? this.window.width : 1,
              s = 1 === r ? l : 2 === r ? this.window.height : 1;
            (t *= n),
              (i *= s),
              (t *= this.options.wheelMultiplier),
              (i *= this.options.wheelMultiplier),
              this.emitter.emit("scroll", { deltaX: t, deltaY: i, event: e });
          };
          onWindowResize = () => {
            this.window = {
              width: window.innerWidth,
              height: window.innerHeight,
            };
          };
        },
        c = class {
          _isScrolling = !1;
          _isStopped = !1;
          _isLocked = !1;
          _preventNextNativeScrollEvent = !1;
          _resetVelocityTimeout = null;
          __rafID = null;
          isTouching;
          time = 0;
          userData = {};
          lastVelocity = 0;
          velocity = 0;
          direction = 0;
          options;
          targetScroll;
          animatedScroll;
          animate = new n();
          emitter = new a();
          dimensions;
          virtualScroll;
          constructor({
            wrapper: e = window,
            content: t = document.documentElement,
            eventsTarget: i = e,
            smoothWheel: r = !0,
            syncTouch: n = !1,
            syncTouchLerp: a = 0.075,
            touchInertiaMultiplier: l = 35,
            duration: o,
            easing: c = (e) => Math.min(1, 1.001 - Math.pow(2, -10 * e)),
            lerp: u = 0.1,
            infinite: h = !1,
            orientation: p = "vertical",
            gestureOrientation: f = "vertical",
            touchMultiplier: m = 1,
            wheelMultiplier: g = 1,
            autoResize: v = !0,
            prevent: b,
            virtualScroll: w,
            overscroll: y = !0,
            autoRaf: x = !1,
            __experimental__naiveDimensions: S = !1,
          } = {}) {
            (window.lenisVersion = "1.1.18"),
              (e && e !== document.documentElement && e !== document.body) ||
                (e = window),
              (this.options = {
                wrapper: e,
                content: t,
                eventsTarget: i,
                smoothWheel: r,
                syncTouch: n,
                syncTouchLerp: a,
                touchInertiaMultiplier: l,
                duration: o,
                easing: c,
                lerp: u,
                infinite: h,
                gestureOrientation: f,
                orientation: p,
                touchMultiplier: m,
                wheelMultiplier: g,
                autoResize: v,
                prevent: b,
                virtualScroll: w,
                overscroll: y,
                autoRaf: x,
                __experimental__naiveDimensions: S,
              }),
              (this.dimensions = new s(e, t, { autoResize: v })),
              this.updateClassName(),
              (this.targetScroll = this.animatedScroll = this.actualScroll),
              this.options.wrapper.addEventListener(
                "scroll",
                this.onNativeScroll,
                !1
              ),
              this.options.wrapper.addEventListener(
                "pointerdown",
                this.onPointerDown,
                !1
              ),
              (this.virtualScroll = new d(i, {
                touchMultiplier: m,
                wheelMultiplier: g,
              })),
              this.virtualScroll.on("scroll", this.onVirtualScroll),
              this.options.autoRaf &&
                (this.__rafID = requestAnimationFrame(this.raf));
          }
          destroy() {
            this.emitter.destroy(),
              this.options.wrapper.removeEventListener(
                "scroll",
                this.onNativeScroll,
                !1
              ),
              this.options.wrapper.removeEventListener(
                "pointerdown",
                this.onPointerDown,
                !1
              ),
              this.virtualScroll.destroy(),
              this.dimensions.destroy(),
              this.cleanUpClassName(),
              this.__rafID && cancelAnimationFrame(this.__rafID);
          }
          on(e, t) {
            return this.emitter.on(e, t);
          }
          off(e, t) {
            return this.emitter.off(e, t);
          }
          setScroll(e) {
            this.isHorizontal
              ? (this.rootElement.scrollLeft = e)
              : (this.rootElement.scrollTop = e);
          }
          onPointerDown = (e) => {
            1 === e.button && this.reset();
          };
          onVirtualScroll = (e) => {
            if (
              "function" == typeof this.options.virtualScroll &&
              !1 === this.options.virtualScroll(e)
            )
              return;
            let { deltaX: t, deltaY: i, event: r } = e;
            if (
              (this.emitter.emit("virtual-scroll", {
                deltaX: t,
                deltaY: i,
                event: r,
              }),
              r.ctrlKey || r.lenisStopPropagation)
            )
              return;
            let n = r.type.includes("touch"),
              s = r.type.includes("wheel");
            this.isTouching = "touchstart" === r.type || "touchmove" === r.type;
            let a = 0 === t && 0 === i;
            if (
              this.options.syncTouch &&
              n &&
              "touchstart" === r.type &&
              a &&
              !this.isStopped &&
              !this.isLocked
            ) {
              this.reset();
              return;
            }
            let l =
              ("vertical" === this.options.gestureOrientation && 0 === i) ||
              ("horizontal" === this.options.gestureOrientation && 0 === t);
            if (a || l) return;
            let o = r.composedPath();
            o = o.slice(0, o.indexOf(this.rootElement));
            let d = this.options.prevent;
            if (
              o.find(
                (e) =>
                  e instanceof HTMLElement &&
                  (("function" == typeof d && d?.(e)) ||
                    e.hasAttribute?.("data-lenis-prevent") ||
                    (n && e.hasAttribute?.("data-lenis-prevent-touch")) ||
                    (s && e.hasAttribute?.("data-lenis-prevent-wheel")))
              )
            )
              return;
            if (this.isStopped || this.isLocked) {
              r.preventDefault();
              return;
            }
            if (
              !(
                (this.options.syncTouch && n) ||
                (this.options.smoothWheel && s)
              )
            ) {
              (this.isScrolling = "native"),
                this.animate.stop(),
                (r.lenisStopPropagation = !0);
              return;
            }
            let c = i;
            "both" === this.options.gestureOrientation
              ? (c = Math.abs(i) > Math.abs(t) ? i : t)
              : "horizontal" === this.options.gestureOrientation && (c = t),
              (!this.options.overscroll ||
                this.options.infinite ||
                (this.options.wrapper !== window &&
                  ((this.animatedScroll > 0 &&
                    this.animatedScroll < this.limit) ||
                    (0 === this.animatedScroll && i > 0) ||
                    (this.animatedScroll === this.limit && i < 0)))) &&
                (r.lenisStopPropagation = !0),
              r.preventDefault();
            let u = n && this.options.syncTouch,
              h = n && "touchend" === r.type && Math.abs(c) > 5;
            h && (c = this.velocity * this.options.touchInertiaMultiplier),
              this.scrollTo(this.targetScroll + c, {
                programmatic: !1,
                ...(u
                  ? { lerp: h ? this.options.syncTouchLerp : 1 }
                  : {
                      lerp: this.options.lerp,
                      duration: this.options.duration,
                      easing: this.options.easing,
                    }),
              });
          };
          resize() {
            this.dimensions.resize(),
              (this.animatedScroll = this.targetScroll = this.actualScroll),
              this.emit();
          }
          emit() {
            this.emitter.emit("scroll", this);
          }
          onNativeScroll = () => {
            if (
              (null !== this._resetVelocityTimeout &&
                (clearTimeout(this._resetVelocityTimeout),
                (this._resetVelocityTimeout = null)),
              this._preventNextNativeScrollEvent)
            ) {
              this._preventNextNativeScrollEvent = !1;
              return;
            }
            if (!1 === this.isScrolling || "native" === this.isScrolling) {
              let e = this.animatedScroll;
              (this.animatedScroll = this.targetScroll = this.actualScroll),
                (this.lastVelocity = this.velocity),
                (this.velocity = this.animatedScroll - e),
                (this.direction = Math.sign(this.animatedScroll - e)),
                this.isStopped || (this.isScrolling = "native"),
                this.emit(),
                0 !== this.velocity &&
                  (this._resetVelocityTimeout = setTimeout(() => {
                    (this.lastVelocity = this.velocity),
                      (this.velocity = 0),
                      (this.isScrolling = !1),
                      this.emit();
                  }, 400));
            }
          };
          reset() {
            (this.isLocked = !1),
              (this.isScrolling = !1),
              (this.animatedScroll = this.targetScroll = this.actualScroll),
              (this.lastVelocity = this.velocity = 0),
              this.animate.stop();
          }
          start() {
            this.isStopped && (this.reset(), (this.isStopped = !1));
          }
          stop() {
            this.isStopped || (this.reset(), (this.isStopped = !0));
          }
          raf = (e) => {
            let t = e - (this.time || e);
            (this.time = e),
              this.animate.advance(0.001 * t),
              this.options.autoRaf &&
                (this.__rafID = requestAnimationFrame(this.raf));
          };
          scrollTo(
            e,
            {
              offset: t = 0,
              immediate: i = !1,
              lock: n = !1,
              duration: s = this.options.duration,
              easing: a = this.options.easing,
              lerp: l = this.options.lerp,
              onStart: o,
              onComplete: d,
              force: c = !1,
              programmatic: u = !0,
              userData: h,
            } = {}
          ) {
            if ((!this.isStopped && !this.isLocked) || c) {
              if ("string" == typeof e && ["top", "left", "start"].includes(e))
                e = 0;
              else if (
                "string" == typeof e &&
                ["bottom", "right", "end"].includes(e)
              )
                e = this.limit;
              else {
                let i;
                if (
                  ("string" == typeof e
                    ? (i = document.querySelector(e))
                    : e instanceof HTMLElement && e?.nodeType && (i = e),
                  i)
                ) {
                  if (this.options.wrapper !== window) {
                    let e = this.rootElement.getBoundingClientRect();
                    t -= this.isHorizontal ? e.left : e.top;
                  }
                  let r = i.getBoundingClientRect();
                  e =
                    (this.isHorizontal ? r.left : r.top) + this.animatedScroll;
                }
              }
              if ("number" == typeof e) {
                if (
                  ((e += t),
                  (e = Math.round(e)),
                  this.options.infinite
                    ? u &&
                      (this.targetScroll = this.animatedScroll = this.scroll)
                    : (e = r(0, e, this.limit)),
                  e === this.targetScroll)
                ) {
                  o?.(this), d?.(this);
                  return;
                }
                if (((this.userData = h ?? {}), i)) {
                  (this.animatedScroll = this.targetScroll = e),
                    this.setScroll(this.scroll),
                    this.reset(),
                    this.preventNextNativeScrollEvent(),
                    this.emit(),
                    d?.(this),
                    (this.userData = {});
                  return;
                }
                u || (this.targetScroll = e),
                  this.animate.fromTo(this.animatedScroll, e, {
                    duration: s,
                    easing: a,
                    lerp: l,
                    onStart: () => {
                      n && (this.isLocked = !0),
                        (this.isScrolling = "smooth"),
                        o?.(this);
                    },
                    onUpdate: (e, t) => {
                      (this.isScrolling = "smooth"),
                        (this.lastVelocity = this.velocity),
                        (this.velocity = e - this.animatedScroll),
                        (this.direction = Math.sign(this.velocity)),
                        (this.animatedScroll = e),
                        this.setScroll(this.scroll),
                        u && (this.targetScroll = e),
                        t || this.emit(),
                        t &&
                          (this.reset(),
                          this.emit(),
                          d?.(this),
                          (this.userData = {}),
                          this.preventNextNativeScrollEvent());
                    },
                  });
              }
            }
          }
          preventNextNativeScrollEvent() {
            (this._preventNextNativeScrollEvent = !0),
              requestAnimationFrame(() => {
                this._preventNextNativeScrollEvent = !1;
              });
          }
          get rootElement() {
            return this.options.wrapper === window
              ? document.documentElement
              : this.options.wrapper;
          }
          get limit() {
            return this.options.__experimental__naiveDimensions
              ? this.isHorizontal
                ? this.rootElement.scrollWidth - this.rootElement.clientWidth
                : this.rootElement.scrollHeight - this.rootElement.clientHeight
              : this.dimensions.limit[this.isHorizontal ? "x" : "y"];
          }
          get isHorizontal() {
            return "horizontal" === this.options.orientation;
          }
          get actualScroll() {
            return this.isHorizontal
              ? this.rootElement.scrollLeft
              : this.rootElement.scrollTop;
          }
          get scroll() {
            var e;
            return this.options.infinite
              ? ((this.animatedScroll % (e = this.limit)) + e) % e
              : this.animatedScroll;
          }
          get progress() {
            return 0 === this.limit ? 1 : this.scroll / this.limit;
          }
          get isScrolling() {
            return this._isScrolling;
          }
          set isScrolling(e) {
            this._isScrolling !== e &&
              ((this._isScrolling = e), this.updateClassName());
          }
          get isStopped() {
            return this._isStopped;
          }
          set isStopped(e) {
            this._isStopped !== e &&
              ((this._isStopped = e), this.updateClassName());
          }
          get isLocked() {
            return this._isLocked;
          }
          set isLocked(e) {
            this._isLocked !== e &&
              ((this._isLocked = e), this.updateClassName());
          }
          get isSmooth() {
            return "smooth" === this.isScrolling;
          }
          get className() {
            let e = "lenis";
            return (
              this.isStopped && (e += " lenis-stopped"),
              this.isLocked && (e += " lenis-locked"),
              this.isScrolling && (e += " lenis-scrolling"),
              "smooth" === this.isScrolling && (e += " lenis-smooth"),
              e
            );
          }
          updateClassName() {
            this.cleanUpClassName(),
              (this.rootElement.className =
                `${this.rootElement.className} ${this.className}`.trim());
          }
          cleanUpClassName() {
            this.rootElement.className = this.rootElement.className
              .replace(/lenis(-\w+)?/g, "")
              .trim();
          }
        },
        u = i(7294),
        h = i(5893),
        p = (0, u.createContext)(null),
        f = new (class {
          constructor(e) {
            this.state = e;
          }
          listeners = [];
          set(e) {
            for (let t of ((this.state = e), this.listeners)) t(this.state);
          }
          subscribe(e) {
            return (
              (this.listeners = [...this.listeners, e]),
              () => {
                this.listeners = this.listeners.filter((t) => t !== e);
              }
            );
          }
          get() {
            return this.state;
          }
        })(null),
        m = (0, u.forwardRef)(
          (
            {
              children: e,
              root: t = !1,
              options: i = {},
              className: r,
              autoRaf: n = !0,
              props: s,
            },
            a
          ) => {
            let l = (0, u.useRef)(null),
              o = (0, u.useRef)(null),
              [d, m] = (0, u.useState)(void 0);
            (0, u.useImperativeHandle)(
              a,
              () => ({ wrapper: l.current, content: o.current, lenis: d }),
              [d]
            ),
              (0, u.useEffect)(() => {
                let e = new c({
                  ...i,
                  ...(!t && { wrapper: l.current, content: o.current }),
                  autoRaf: i?.autoRaf ?? n,
                });
                return (
                  m(e),
                  () => {
                    e.destroy(), m(void 0);
                  }
                );
              }, [t, JSON.stringify(i)]);
            let g = (0, u.useRef)([]),
              v = (0, u.useCallback)((e, t) => {
                g.current.push({ callback: e, priority: t }),
                  g.current.sort((e, t) => e.priority - t.priority);
              }, []),
              b = (0, u.useCallback)((e) => {
                g.current = g.current.filter((t) => t.callback !== e);
              }, []);
            return (
              (0, u.useEffect)(() => {
                if (t && d)
                  return (
                    f.set({ lenis: d, addCallback: v, removeCallback: b }),
                    () => f.set(null)
                  );
              }, [t, d, v, b]),
              (0, u.useEffect)(() => {
                if (!d) return;
                let e = (e) => {
                  for (let t = 0; t < g.current.length; t++)
                    g.current[t]?.callback(e);
                };
                return (
                  d.on("scroll", e),
                  () => {
                    d.off("scroll", e);
                  }
                );
              }, [d]),
              (0, h.jsx)(p.Provider, {
                value: { lenis: d, addCallback: v, removeCallback: b },
                children: t
                  ? e
                  : (0, h.jsx)("div", {
                      ref: l,
                      className: r,
                      ...s,
                      children: (0, h.jsx)("div", { ref: o, children: e }),
                    }),
              })
            );
          }
        );
    },
    6495: function (e, t, i) {
      "use strict";
      i.d(t, {
        $Q: function () {
          return c;
        },
      });
      var r,
        n = i(7294),
        s = i(3148);
      let a = "label";
      function l(e, t) {
        "function" == typeof e ? e(t) : e && (e.current = t);
      }
      function o(e, t) {
        let i =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : a,
          r = [];
        e.datasets = t.map((t) => {
          let n = e.datasets.find((e) => e[i] === t[i]);
          return !n || !t.data || r.includes(n)
            ? { ...t }
            : (r.push(n), Object.assign(n, t), n);
        });
      }
      let d = (0, n.forwardRef)(function (e, t) {
          let {
              height: i = 150,
              width: r = 300,
              redraw: d = !1,
              datasetIdKey: c,
              type: u,
              data: h,
              options: p,
              plugins: f = [],
              fallbackContent: m,
              updateMode: g,
              ...v
            } = e,
            b = (0, n.useRef)(null),
            w = (0, n.useRef)(null),
            y = () => {
              b.current &&
                ((w.current = new s.kL(b.current, {
                  type: u,
                  data: (function (e) {
                    var t;
                    let i =
                        arguments.length > 1 && void 0 !== arguments[1]
                          ? arguments[1]
                          : a,
                      r = { labels: [], datasets: [] };
                    return (
                      (t = e.labels), (r.labels = t), o(r, e.datasets, i), r
                    );
                  })(h, c),
                  options: p && { ...p },
                  plugins: f,
                })),
                l(t, w.current));
            },
            x = () => {
              l(t, null),
                w.current && (w.current.destroy(), (w.current = null));
            };
          return (
            (0, n.useEffect)(() => {
              !d &&
                w.current &&
                p &&
                (function (e, t) {
                  let i = e.options;
                  i && t && Object.assign(i, t);
                })(w.current, p);
            }, [d, p]),
            (0, n.useEffect)(() => {
              if (!d && w.current) {
                var e, t;
                (e = w.current.config.data), (t = h.labels), (e.labels = t);
              }
            }, [d, h.labels]),
            (0, n.useEffect)(() => {
              !d &&
                w.current &&
                h.datasets &&
                o(w.current.config.data, h.datasets, c);
            }, [d, h.datasets]),
            (0, n.useEffect)(() => {
              w.current && (d ? (x(), setTimeout(y)) : w.current.update(g));
            }, [d, p, h.labels, h.datasets, g]),
            (0, n.useEffect)(() => {
              w.current && (x(), setTimeout(y));
            }, [u]),
            (0, n.useEffect)(() => (y(), () => x()), []),
            n.createElement(
              "canvas",
              { ref: b, role: "img", height: i, width: r, ...v },
              m
            )
          );
        }),
        c =
          ((r = s.vn),
          s.kL.register(r),
          (0, n.forwardRef)((e, t) =>
            n.createElement(d, { ...e, ref: t, type: "bar" })
          ));
    },
    9304: function (e, t, i) {
      "use strict";
      i.d(t, {
        W_: function () {
          return s;
        },
        tl: function () {
          return l;
        },
      }),
        i(3433);
      var r = i(7185);
      function n(e, t, i, n) {
        return (
          e.params.createElements &&
            Object.keys(n).forEach((s) => {
              if (!i[s] && !0 === i.auto) {
                let a = (0, r.e)(e.el, `.${n[s]}`)[0];
                a ||
                  (((a = (0, r.c)("div", n[s])).className = n[s]),
                  e.el.append(a)),
                  (i[s] = a),
                  (t[s] = a);
              }
            }),
          i
        );
      }
      function s(e) {
        let { swiper: t, extendParams: i, on: s, emit: a } = e;
        function l(e) {
          let i;
          return e &&
            "string" == typeof e &&
            t.isElement &&
            (i = t.el.querySelector(e) || t.hostEl.querySelector(e))
            ? i
            : (e &&
                ("string" == typeof e &&
                  (i = [...document.querySelectorAll(e)]),
                t.params.uniqueNavElements &&
                "string" == typeof e &&
                i &&
                i.length > 1 &&
                1 === t.el.querySelectorAll(e).length
                  ? (i = t.el.querySelector(e))
                  : i && 1 === i.length && (i = i[0])),
              e && !i)
            ? e
            : i;
        }
        function o(e, i) {
          let n = t.params.navigation;
          (e = (0, r.m)(e)).forEach((e) => {
            e &&
              (e.classList[i ? "add" : "remove"](...n.disabledClass.split(" ")),
              "BUTTON" === e.tagName && (e.disabled = i),
              t.params.watchOverflow &&
                t.enabled &&
                e.classList[t.isLocked ? "add" : "remove"](n.lockClass));
          });
        }
        function d() {
          let { nextEl: e, prevEl: i } = t.navigation;
          if (t.params.loop) {
            o(i, !1), o(e, !1);
            return;
          }
          o(i, t.isBeginning && !t.params.rewind),
            o(e, t.isEnd && !t.params.rewind);
        }
        function c(e) {
          e.preventDefault(),
            (!t.isBeginning || t.params.loop || t.params.rewind) &&
              (t.slidePrev(), a("navigationPrev"));
        }
        function u(e) {
          e.preventDefault(),
            (!t.isEnd || t.params.loop || t.params.rewind) &&
              (t.slideNext(), a("navigationNext"));
        }
        function h() {
          let e = t.params.navigation;
          if (
            ((t.params.navigation = n(
              t,
              t.originalParams.navigation,
              t.params.navigation,
              { nextEl: "swiper-button-next", prevEl: "swiper-button-prev" }
            )),
            !(e.nextEl || e.prevEl))
          )
            return;
          let i = l(e.nextEl),
            s = l(e.prevEl);
          Object.assign(t.navigation, { nextEl: i, prevEl: s }),
            (i = (0, r.m)(i)),
            (s = (0, r.m)(s));
          let a = (i, r) => {
            i && i.addEventListener("click", "next" === r ? u : c),
              !t.enabled && i && i.classList.add(...e.lockClass.split(" "));
          };
          i.forEach((e) => a(e, "next")), s.forEach((e) => a(e, "prev"));
        }
        function p() {
          let { nextEl: e, prevEl: i } = t.navigation;
          (e = (0, r.m)(e)), (i = (0, r.m)(i));
          let n = (e, i) => {
            e.removeEventListener("click", "next" === i ? u : c),
              e.classList.remove(
                ...t.params.navigation.disabledClass.split(" ")
              );
          };
          e.forEach((e) => n(e, "next")), i.forEach((e) => n(e, "prev"));
        }
        i({
          navigation: {
            nextEl: null,
            prevEl: null,
            hideOnClick: !1,
            disabledClass: "swiper-button-disabled",
            hiddenClass: "swiper-button-hidden",
            lockClass: "swiper-button-lock",
            navigationDisabledClass: "swiper-navigation-disabled",
          },
        }),
          (t.navigation = { nextEl: null, prevEl: null }),
          s("init", () => {
            !1 === t.params.navigation.enabled ? f() : (h(), d());
          }),
          s("toEdge fromEdge lock unlock", () => {
            d();
          }),
          s("destroy", () => {
            p();
          }),
          s("enable disable", () => {
            let { nextEl: e, prevEl: i } = t.navigation;
            if (((e = (0, r.m)(e)), (i = (0, r.m)(i)), t.enabled)) {
              d();
              return;
            }
            [...e, ...i]
              .filter((e) => !!e)
              .forEach((e) => e.classList.add(t.params.navigation.lockClass));
          }),
          s("click", (e, i) => {
            let { nextEl: n, prevEl: s } = t.navigation;
            (n = (0, r.m)(n)), (s = (0, r.m)(s));
            let l = i.target,
              o = s.includes(l) || n.includes(l);
            if (t.isElement && !o) {
              let e = i.path || (i.composedPath && i.composedPath());
              e && (o = e.find((e) => n.includes(e) || s.includes(e)));
            }
            if (t.params.navigation.hideOnClick && !o) {
              let e;
              if (
                t.pagination &&
                t.params.pagination &&
                t.params.pagination.clickable &&
                (t.pagination.el === l || t.pagination.el.contains(l))
              )
                return;
              n.length
                ? (e = n[0].classList.contains(t.params.navigation.hiddenClass))
                : s.length &&
                  (e = s[0].classList.contains(
                    t.params.navigation.hiddenClass
                  )),
                !0 === e ? a("navigationShow") : a("navigationHide"),
                [...n, ...s]
                  .filter((e) => !!e)
                  .forEach((e) =>
                    e.classList.toggle(t.params.navigation.hiddenClass)
                  );
            }
          });
        let f = () => {
          t.el.classList.add(
            ...t.params.navigation.navigationDisabledClass.split(" ")
          ),
            p();
        };
        Object.assign(t.navigation, {
          enable: () => {
            t.el.classList.remove(
              ...t.params.navigation.navigationDisabledClass.split(" ")
            ),
              h(),
              d();
          },
          disable: f,
          update: d,
          init: h,
          destroy: p,
        });
      }
      function a(e) {
        return (
          void 0 === e && (e = ""),
          `.${e
            .trim()
            .replace(/([\.:!+\/])/g, "\\$1")
            .replace(/ /g, ".")}`
        );
      }
      function l(e) {
        let t,
          { swiper: i, extendParams: s, on: l, emit: o } = e,
          d = "swiper-pagination";
        s({
          pagination: {
            el: null,
            bulletElement: "span",
            clickable: !1,
            hideOnClick: !1,
            renderBullet: null,
            renderProgressbar: null,
            renderFraction: null,
            renderCustom: null,
            progressbarOpposite: !1,
            type: "bullets",
            dynamicBullets: !1,
            dynamicMainBullets: 1,
            formatFractionCurrent: (e) => e,
            formatFractionTotal: (e) => e,
            bulletClass: `${d}-bullet`,
            bulletActiveClass: `${d}-bullet-active`,
            modifierClass: `${d}-`,
            currentClass: `${d}-current`,
            totalClass: `${d}-total`,
            hiddenClass: `${d}-hidden`,
            progressbarFillClass: `${d}-progressbar-fill`,
            progressbarOppositeClass: `${d}-progressbar-opposite`,
            clickableClass: `${d}-clickable`,
            lockClass: `${d}-lock`,
            horizontalClass: `${d}-horizontal`,
            verticalClass: `${d}-vertical`,
            paginationDisabledClass: `${d}-disabled`,
          },
        }),
          (i.pagination = { el: null, bullets: [] });
        let c = 0;
        function u() {
          return (
            !i.params.pagination.el ||
            !i.pagination.el ||
            (Array.isArray(i.pagination.el) && 0 === i.pagination.el.length)
          );
        }
        function h(e, t) {
          let { bulletActiveClass: r } = i.params.pagination;
          e &&
            (e = e[`${"prev" === t ? "previous" : "next"}ElementSibling`]) &&
            (e.classList.add(`${r}-${t}`),
            (e = e[`${"prev" === t ? "previous" : "next"}ElementSibling`]) &&
              e.classList.add(`${r}-${t}-${t}`));
        }
        function p(e) {
          let t = e.target.closest(a(i.params.pagination.bulletClass));
          if (!t) return;
          e.preventDefault();
          let n = (0, r.h)(t) * i.params.slidesPerGroup;
          if (i.params.loop) {
            var s, l, o;
            if (i.realIndex === n) return;
            let e =
              ((s = i.realIndex),
              (l = n),
              ((s %= o = i.slides.length), (l %= o) === s + 1)
                ? "next"
                : l === s - 1
                ? "previous"
                : void 0);
            "next" === e
              ? i.slideNext()
              : "previous" === e
              ? i.slidePrev()
              : i.slideToLoop(n);
          } else i.slideTo(n);
        }
        function f() {
          let e, n;
          let s = i.rtl,
            l = i.params.pagination;
          if (u()) return;
          let d = i.pagination.el;
          d = (0, r.m)(d);
          let p =
              i.virtual && i.params.virtual.enabled
                ? i.virtual.slides.length
                : i.slides.length,
            f = i.params.loop
              ? Math.ceil(p / i.params.slidesPerGroup)
              : i.snapGrid.length;
          if (
            (i.params.loop
              ? ((n = i.previousRealIndex || 0),
                (e =
                  i.params.slidesPerGroup > 1
                    ? Math.floor(i.realIndex / i.params.slidesPerGroup)
                    : i.realIndex))
              : void 0 !== i.snapIndex
              ? ((e = i.snapIndex), (n = i.previousSnapIndex))
              : ((n = i.previousIndex || 0), (e = i.activeIndex || 0)),
            "bullets" === l.type &&
              i.pagination.bullets &&
              i.pagination.bullets.length > 0)
          ) {
            let a, o, u;
            let p = i.pagination.bullets;
            if (
              (l.dynamicBullets &&
                ((t = (0, r.f)(
                  p[0],
                  i.isHorizontal() ? "width" : "height",
                  !0
                )),
                d.forEach((e) => {
                  e.style[i.isHorizontal() ? "width" : "height"] = `${
                    t * (l.dynamicMainBullets + 4)
                  }px`;
                }),
                l.dynamicMainBullets > 1 &&
                  void 0 !== n &&
                  ((c += e - (n || 0)) > l.dynamicMainBullets - 1
                    ? (c = l.dynamicMainBullets - 1)
                    : c < 0 && (c = 0)),
                (u =
                  ((o =
                    (a = Math.max(e - c, 0)) +
                    (Math.min(p.length, l.dynamicMainBullets) - 1)) +
                    a) /
                  2)),
              p.forEach((e) => {
                let t = [
                  ...[
                    "",
                    "-next",
                    "-next-next",
                    "-prev",
                    "-prev-prev",
                    "-main",
                  ].map((e) => `${l.bulletActiveClass}${e}`),
                ]
                  .map((e) =>
                    "string" == typeof e && e.includes(" ") ? e.split(" ") : e
                  )
                  .flat();
                e.classList.remove(...t);
              }),
              d.length > 1)
            )
              p.forEach((t) => {
                let n = (0, r.h)(t);
                n === e
                  ? t.classList.add(...l.bulletActiveClass.split(" "))
                  : i.isElement && t.setAttribute("part", "bullet"),
                  l.dynamicBullets &&
                    (n >= a &&
                      n <= o &&
                      t.classList.add(
                        ...`${l.bulletActiveClass}-main`.split(" ")
                      ),
                    n === a && h(t, "prev"),
                    n === o && h(t, "next"));
              });
            else {
              let t = p[e];
              if (
                (t && t.classList.add(...l.bulletActiveClass.split(" ")),
                i.isElement &&
                  p.forEach((t, i) => {
                    t.setAttribute(
                      "part",
                      i === e ? "bullet-active" : "bullet"
                    );
                  }),
                l.dynamicBullets)
              ) {
                let e = p[a],
                  t = p[o];
                for (let e = a; e <= o; e += 1)
                  p[e] &&
                    p[e].classList.add(
                      ...`${l.bulletActiveClass}-main`.split(" ")
                    );
                h(e, "prev"), h(t, "next");
              }
            }
            if (l.dynamicBullets) {
              let e = Math.min(p.length, l.dynamicMainBullets + 4),
                r = (t * e - t) / 2 - u * t,
                n = s ? "right" : "left";
              p.forEach((e) => {
                e.style[i.isHorizontal() ? n : "top"] = `${r}px`;
              });
            }
          }
          d.forEach((t, r) => {
            if (
              ("fraction" === l.type &&
                (t.querySelectorAll(a(l.currentClass)).forEach((t) => {
                  t.textContent = l.formatFractionCurrent(e + 1);
                }),
                t.querySelectorAll(a(l.totalClass)).forEach((e) => {
                  e.textContent = l.formatFractionTotal(f);
                })),
              "progressbar" === l.type)
            ) {
              let r;
              r = l.progressbarOpposite
                ? i.isHorizontal()
                  ? "vertical"
                  : "horizontal"
                : i.isHorizontal()
                ? "horizontal"
                : "vertical";
              let n = (e + 1) / f,
                s = 1,
                o = 1;
              "horizontal" === r ? (s = n) : (o = n),
                t.querySelectorAll(a(l.progressbarFillClass)).forEach((e) => {
                  (e.style.transform = `translate3d(0,0,0) scaleX(${s}) scaleY(${o})`),
                    (e.style.transitionDuration = `${i.params.speed}ms`);
                });
            }
            "custom" === l.type && l.renderCustom
              ? ((t.innerHTML = l.renderCustom(i, e + 1, f)),
                0 === r && o("paginationRender", t))
              : (0 === r && o("paginationRender", t), o("paginationUpdate", t)),
              i.params.watchOverflow &&
                i.enabled &&
                t.classList[i.isLocked ? "add" : "remove"](l.lockClass);
          });
        }
        function m() {
          let e = i.params.pagination;
          if (u()) return;
          let t =
              i.virtual && i.params.virtual.enabled
                ? i.virtual.slides.length
                : i.grid && i.params.grid.rows > 1
                ? i.slides.length / Math.ceil(i.params.grid.rows)
                : i.slides.length,
            n = i.pagination.el;
          n = (0, r.m)(n);
          let s = "";
          if ("bullets" === e.type) {
            let r = i.params.loop
              ? Math.ceil(t / i.params.slidesPerGroup)
              : i.snapGrid.length;
            i.params.freeMode && i.params.freeMode.enabled && r > t && (r = t);
            for (let t = 0; t < r; t += 1)
              e.renderBullet
                ? (s += e.renderBullet.call(i, t, e.bulletClass))
                : (s += `<${e.bulletElement} ${
                    i.isElement ? 'part="bullet"' : ""
                  } class="${e.bulletClass}"></${e.bulletElement}>`);
          }
          "fraction" === e.type &&
            (s = e.renderFraction
              ? e.renderFraction.call(i, e.currentClass, e.totalClass)
              : `<span class="${e.currentClass}"></span> / <span class="${e.totalClass}"></span>`),
            "progressbar" === e.type &&
              (s = e.renderProgressbar
                ? e.renderProgressbar.call(i, e.progressbarFillClass)
                : `<span class="${e.progressbarFillClass}"></span>`),
            (i.pagination.bullets = []),
            n.forEach((t) => {
              "custom" !== e.type && (t.innerHTML = s || ""),
                "bullets" === e.type &&
                  i.pagination.bullets.push(
                    ...t.querySelectorAll(a(e.bulletClass))
                  );
            }),
            "custom" !== e.type && o("paginationRender", n[0]);
        }
        function g() {
          let e;
          i.params.pagination = n(
            i,
            i.originalParams.pagination,
            i.params.pagination,
            { el: "swiper-pagination" }
          );
          let t = i.params.pagination;
          t.el &&
            ("string" == typeof t.el &&
              i.isElement &&
              (e = i.el.querySelector(t.el)),
            e ||
              "string" != typeof t.el ||
              (e = [...document.querySelectorAll(t.el)]),
            e || (e = t.el),
            e &&
              0 !== e.length &&
              (i.params.uniqueNavElements &&
                "string" == typeof t.el &&
                Array.isArray(e) &&
                e.length > 1 &&
                (e = [...i.el.querySelectorAll(t.el)]).length > 1 &&
                (e = e.find((e) => (0, r.a)(e, ".swiper")[0] === i.el)),
              Array.isArray(e) && 1 === e.length && (e = e[0]),
              Object.assign(i.pagination, { el: e }),
              (e = (0, r.m)(e)).forEach((e) => {
                "bullets" === t.type &&
                  t.clickable &&
                  e.classList.add(...(t.clickableClass || "").split(" ")),
                  e.classList.add(t.modifierClass + t.type),
                  e.classList.add(
                    i.isHorizontal() ? t.horizontalClass : t.verticalClass
                  ),
                  "bullets" === t.type &&
                    t.dynamicBullets &&
                    (e.classList.add(`${t.modifierClass}${t.type}-dynamic`),
                    (c = 0),
                    t.dynamicMainBullets < 1 && (t.dynamicMainBullets = 1)),
                  "progressbar" === t.type &&
                    t.progressbarOpposite &&
                    e.classList.add(t.progressbarOppositeClass),
                  t.clickable && e.addEventListener("click", p),
                  i.enabled || e.classList.add(t.lockClass);
              })));
        }
        function v() {
          let e = i.params.pagination;
          if (u()) return;
          let t = i.pagination.el;
          t &&
            (t = (0, r.m)(t)).forEach((t) => {
              t.classList.remove(e.hiddenClass),
                t.classList.remove(e.modifierClass + e.type),
                t.classList.remove(
                  i.isHorizontal() ? e.horizontalClass : e.verticalClass
                ),
                e.clickable &&
                  (t.classList.remove(...(e.clickableClass || "").split(" ")),
                  t.removeEventListener("click", p));
            }),
            i.pagination.bullets &&
              i.pagination.bullets.forEach((t) =>
                t.classList.remove(...e.bulletActiveClass.split(" "))
              );
        }
        l("changeDirection", () => {
          if (!i.pagination || !i.pagination.el) return;
          let e = i.params.pagination,
            { el: t } = i.pagination;
          (t = (0, r.m)(t)).forEach((t) => {
            t.classList.remove(e.horizontalClass, e.verticalClass),
              t.classList.add(
                i.isHorizontal() ? e.horizontalClass : e.verticalClass
              );
          });
        }),
          l("init", () => {
            !1 === i.params.pagination.enabled ? b() : (g(), m(), f());
          }),
          l("activeIndexChange", () => {
            void 0 === i.snapIndex && f();
          }),
          l("snapIndexChange", () => {
            f();
          }),
          l("snapGridLengthChange", () => {
            m(), f();
          }),
          l("destroy", () => {
            v();
          }),
          l("enable disable", () => {
            let { el: e } = i.pagination;
            e &&
              (e = (0, r.m)(e)).forEach((e) =>
                e.classList[i.enabled ? "remove" : "add"](
                  i.params.pagination.lockClass
                )
              );
          }),
          l("lock unlock", () => {
            f();
          }),
          l("click", (e, t) => {
            let n = t.target,
              s = (0, r.m)(i.pagination.el);
            if (
              i.params.pagination.el &&
              i.params.pagination.hideOnClick &&
              s &&
              s.length > 0 &&
              !n.classList.contains(i.params.pagination.bulletClass)
            ) {
              if (
                i.navigation &&
                ((i.navigation.nextEl && n === i.navigation.nextEl) ||
                  (i.navigation.prevEl && n === i.navigation.prevEl))
              )
                return;
              !0 === s[0].classList.contains(i.params.pagination.hiddenClass)
                ? o("paginationShow")
                : o("paginationHide"),
                s.forEach((e) =>
                  e.classList.toggle(i.params.pagination.hiddenClass)
                );
            }
          });
        let b = () => {
          i.el.classList.add(i.params.pagination.paginationDisabledClass);
          let { el: e } = i.pagination;
          e &&
            (e = (0, r.m)(e)).forEach((e) =>
              e.classList.add(i.params.pagination.paginationDisabledClass)
            ),
            v();
        };
        Object.assign(i.pagination, {
          enable: () => {
            i.el.classList.remove(i.params.pagination.paginationDisabledClass);
            let { el: e } = i.pagination;
            e &&
              (e = (0, r.m)(e)).forEach((e) =>
                e.classList.remove(i.params.pagination.paginationDisabledClass)
              ),
              g(),
              m(),
              f();
          },
          disable: b,
          render: m,
          update: f,
          init: g,
          destroy: v,
        });
      }
    },
    3433: function (e, t, i) {
      "use strict";
      function r(e) {
        return (
          null !== e &&
          "object" == typeof e &&
          "constructor" in e &&
          e.constructor === Object
        );
      }
      function n(e, t) {
        void 0 === e && (e = {}),
          void 0 === t && (t = {}),
          Object.keys(t).forEach((i) => {
            void 0 === e[i]
              ? (e[i] = t[i])
              : r(t[i]) &&
                r(e[i]) &&
                Object.keys(t[i]).length > 0 &&
                n(e[i], t[i]);
          });
      }
      i.d(t, {
        a: function () {
          return o;
        },
        g: function () {
          return a;
        },
      });
      let s = {
        body: {},
        addEventListener() {},
        removeEventListener() {},
        activeElement: { blur() {}, nodeName: "" },
        querySelector: () => null,
        querySelectorAll: () => [],
        getElementById: () => null,
        createEvent: () => ({ initEvent() {} }),
        createElement: () => ({
          children: [],
          childNodes: [],
          style: {},
          setAttribute() {},
          getElementsByTagName: () => [],
        }),
        createElementNS: () => ({}),
        importNode: () => null,
        location: {
          hash: "",
          host: "",
          hostname: "",
          href: "",
          origin: "",
          pathname: "",
          protocol: "",
          search: "",
        },
      };
      function a() {
        let e = "undefined" != typeof document ? document : {};
        return n(e, s), e;
      }
      let l = {
        document: s,
        navigator: { userAgent: "" },
        location: {
          hash: "",
          host: "",
          hostname: "",
          href: "",
          origin: "",
          pathname: "",
          protocol: "",
          search: "",
        },
        history: { replaceState() {}, pushState() {}, go() {}, back() {} },
        CustomEvent: function () {
          return this;
        },
        addEventListener() {},
        removeEventListener() {},
        getComputedStyle: () => ({ getPropertyValue: () => "" }),
        Image() {},
        Date() {},
        screen: {},
        setTimeout() {},
        clearTimeout() {},
        matchMedia: () => ({}),
        requestAnimationFrame: (e) =>
          "undefined" == typeof setTimeout ? (e(), null) : setTimeout(e, 0),
        cancelAnimationFrame(e) {
          "undefined" != typeof setTimeout && clearTimeout(e);
        },
      };
      function o() {
        let e = "undefined" != typeof window ? window : {};
        return n(e, l), e;
      }
    },
    7185: function (e, t, i) {
      "use strict";
      i.d(t, {
        a: function () {
          return w;
        },
        c: function () {
          return f;
        },
        d: function () {
          return a;
        },
        e: function () {
          return u;
        },
        f: function () {
          return y;
        },
        h: function () {
          return b;
        },
        j: function () {
          return l;
        },
        m: function () {
          return x;
        },
        n: function () {
          return s;
        },
        p: function () {
          return v;
        },
        q: function () {
          return g;
        },
        r: function () {
          return m;
        },
        s: function () {
          return d;
        },
        t: function () {
          return c;
        },
        u: function () {
          return p;
        },
        v: function () {
          return h;
        },
        w: function () {
          return function e() {
            let t = Object(arguments.length <= 0 ? void 0 : arguments[0]),
              i = ["__proto__", "constructor", "prototype"];
            for (let r = 1; r < arguments.length; r += 1) {
              let n = r < 0 || arguments.length <= r ? void 0 : arguments[r];
              if (
                null != n &&
                ("undefined" != typeof window && void 0 !== window.HTMLElement
                  ? !(n instanceof HTMLElement)
                  : !n || (1 !== n.nodeType && 11 !== n.nodeType))
              ) {
                let r = Object.keys(Object(n)).filter((e) => 0 > i.indexOf(e));
                for (let i = 0, s = r.length; i < s; i += 1) {
                  let s = r[i],
                    a = Object.getOwnPropertyDescriptor(n, s);
                  void 0 !== a &&
                    a.enumerable &&
                    (o(t[s]) && o(n[s])
                      ? n[s].__swiper__
                        ? (t[s] = n[s])
                        : e(t[s], n[s])
                      : !o(t[s]) && o(n[s])
                      ? ((t[s] = {}),
                        n[s].__swiper__ ? (t[s] = n[s]) : e(t[s], n[s]))
                      : (t[s] = n[s]));
                }
              }
            }
            return t;
          };
        },
        x: function () {
          return n;
        },
      });
      var r = i(3433);
      function n(e) {
        Object.keys(e).forEach((t) => {
          try {
            e[t] = null;
          } catch (e) {}
          try {
            delete e[t];
          } catch (e) {}
        });
      }
      function s(e, t) {
        return void 0 === t && (t = 0), setTimeout(e, t);
      }
      function a() {
        return Date.now();
      }
      function l(e, t) {
        let i, n, s;
        void 0 === t && (t = "x");
        let a = (0, r.a)(),
          l = (function (e) {
            let t;
            let i = (0, r.a)();
            return (
              i.getComputedStyle && (t = i.getComputedStyle(e, null)),
              !t && e.currentStyle && (t = e.currentStyle),
              t || (t = e.style),
              t
            );
          })(e);
        return (
          a.WebKitCSSMatrix
            ? ((n = l.transform || l.webkitTransform).split(",").length > 6 &&
                (n = n
                  .split(", ")
                  .map((e) => e.replace(",", "."))
                  .join(", ")),
              (s = new a.WebKitCSSMatrix("none" === n ? "" : n)))
            : (i = (s =
                l.MozTransform ||
                l.OTransform ||
                l.MsTransform ||
                l.msTransform ||
                l.transform ||
                l
                  .getPropertyValue("transform")
                  .replace("translate(", "matrix(1, 0, 0, 1,"))
                .toString()
                .split(",")),
          "x" === t &&
            (n = a.WebKitCSSMatrix
              ? s.m41
              : 16 === i.length
              ? parseFloat(i[12])
              : parseFloat(i[4])),
          "y" === t &&
            (n = a.WebKitCSSMatrix
              ? s.m42
              : 16 === i.length
              ? parseFloat(i[13])
              : parseFloat(i[5])),
          n || 0
        );
      }
      function o(e) {
        return (
          "object" == typeof e &&
          null !== e &&
          e.constructor &&
          "Object" === Object.prototype.toString.call(e).slice(8, -1)
        );
      }
      function d(e, t, i) {
        e.style.setProperty(t, i);
      }
      function c(e) {
        let t,
          { swiper: i, targetPosition: n, side: s } = e,
          a = (0, r.a)(),
          l = -i.translate,
          o = null,
          d = i.params.speed;
        (i.wrapperEl.style.scrollSnapType = "none"),
          a.cancelAnimationFrame(i.cssModeFrameID);
        let c = n > l ? "next" : "prev",
          u = (e, t) => ("next" === c && e >= t) || ("prev" === c && e <= t),
          h = () => {
            (t = new Date().getTime()), null === o && (o = t);
            let e =
              l +
              (0.5 -
                Math.cos(Math.max(Math.min((t - o) / d, 1), 0) * Math.PI) / 2) *
                (n - l);
            if (
              (u(e, n) && (e = n), i.wrapperEl.scrollTo({ [s]: e }), u(e, n))
            ) {
              (i.wrapperEl.style.overflow = "hidden"),
                (i.wrapperEl.style.scrollSnapType = ""),
                setTimeout(() => {
                  (i.wrapperEl.style.overflow = ""),
                    i.wrapperEl.scrollTo({ [s]: e });
                }),
                a.cancelAnimationFrame(i.cssModeFrameID);
              return;
            }
            i.cssModeFrameID = a.requestAnimationFrame(h);
          };
        h();
      }
      function u(e, t) {
        void 0 === t && (t = "");
        let i = [...e.children];
        return (e instanceof HTMLSlotElement && i.push(...e.assignedElements()),
        t)
          ? i.filter((e) => e.matches(t))
          : i;
      }
      function h(e, t) {
        let i = t.contains(e);
        return (
          !(!i && t instanceof HTMLSlotElement) ||
            (i = [...t.assignedElements()].includes(e)) ||
            (i = (function (e, t) {
              let i = [t];
              for (; i.length > 0; ) {
                let t = i.shift();
                if (e === t) return !0;
                i.push(
                  ...t.children,
                  ...(t.shadowRoot?.children || []),
                  ...(t.assignedElements?.() || [])
                );
              }
            })(e, t)),
          i
        );
      }
      function p(e) {
        try {
          console.warn(e);
          return;
        } catch (e) {}
      }
      function f(e, t) {
        var i;
        void 0 === t && (t = []);
        let r = document.createElement(e);
        return (
          r.classList.add(
            ...(Array.isArray(t)
              ? t
              : (void 0 === (i = t) && (i = ""),
                i
                  .trim()
                  .split(" ")
                  .filter((e) => !!e.trim())))
          ),
          r
        );
      }
      function m(e, t) {
        let i = [];
        for (; e.previousElementSibling; ) {
          let r = e.previousElementSibling;
          t ? r.matches(t) && i.push(r) : i.push(r), (e = r);
        }
        return i;
      }
      function g(e, t) {
        let i = [];
        for (; e.nextElementSibling; ) {
          let r = e.nextElementSibling;
          t ? r.matches(t) && i.push(r) : i.push(r), (e = r);
        }
        return i;
      }
      function v(e, t) {
        return (0, r.a)().getComputedStyle(e, null).getPropertyValue(t);
      }
      function b(e) {
        let t,
          i = e;
        if (i) {
          for (t = 0; null !== (i = i.previousSibling); )
            1 === i.nodeType && (t += 1);
          return t;
        }
      }
      function w(e, t) {
        let i = [],
          r = e.parentElement;
        for (; r; )
          t ? r.matches(t) && i.push(r) : i.push(r), (r = r.parentElement);
        return i;
      }
      function y(e, t, i) {
        let n = (0, r.a)();
        return i
          ? e["width" === t ? "offsetWidth" : "offsetHeight"] +
              parseFloat(
                n
                  .getComputedStyle(e, null)
                  .getPropertyValue(
                    "width" === t ? "margin-right" : "margin-top"
                  )
              ) +
              parseFloat(
                n
                  .getComputedStyle(e, null)
                  .getPropertyValue(
                    "width" === t ? "margin-left" : "margin-bottom"
                  )
              )
          : e.offsetWidth;
      }
      function x(e) {
        return (Array.isArray(e) ? e : [e]).filter((e) => !!e);
      }
    },
    2261: function (e, t, i) {
      "use strict";
      let r, n, s;
      i.d(t, {
        tq: function () {
          return G;
        },
        o5: function () {
          return q;
        },
      });
      var a = i(7294),
        l = i(3433),
        o = i(7185);
      function d() {
        return (
          r ||
            (r = (function () {
              let e = (0, l.a)(),
                t = (0, l.g)();
              return {
                smoothScroll:
                  t.documentElement &&
                  t.documentElement.style &&
                  "scrollBehavior" in t.documentElement.style,
                touch: !!(
                  "ontouchstart" in e ||
                  (e.DocumentTouch && t instanceof e.DocumentTouch)
                ),
              };
            })()),
          r
        );
      }
      function c(e) {
        return (
          void 0 === e && (e = {}),
          n ||
            (n = (function (e) {
              let { userAgent: t } = void 0 === e ? {} : e,
                i = d(),
                r = (0, l.a)(),
                n = r.navigator.platform,
                s = t || r.navigator.userAgent,
                a = { ios: !1, android: !1 },
                o = r.screen.width,
                c = r.screen.height,
                u = s.match(/(Android);?[\s\/]+([\d.]+)?/),
                h = s.match(/(iPad).*OS\s([\d_]+)/),
                p = s.match(/(iPod)(.*OS\s([\d_]+))?/),
                f = !h && s.match(/(iPhone\sOS|iOS)\s([\d_]+)/),
                m = "MacIntel" === n;
              return (
                !h &&
                  m &&
                  i.touch &&
                  [
                    "1024x1366",
                    "1366x1024",
                    "834x1194",
                    "1194x834",
                    "834x1112",
                    "1112x834",
                    "768x1024",
                    "1024x768",
                    "820x1180",
                    "1180x820",
                    "810x1080",
                    "1080x810",
                  ].indexOf(`${o}x${c}`) >= 0 &&
                  ((h = s.match(/(Version)\/([\d.]+)/)) ||
                    (h = [0, 1, "13_0_0"]),
                  (m = !1)),
                u && "Win32" !== n && ((a.os = "android"), (a.android = !0)),
                (h || f || p) && ((a.os = "ios"), (a.ios = !0)),
                a
              );
            })(e)),
          n
        );
      }
      let u = (e, t, i) => {
          t && !e.classList.contains(i)
            ? e.classList.add(i)
            : !t && e.classList.contains(i) && e.classList.remove(i);
        },
        h = (e, t, i) => {
          t && !e.classList.contains(i)
            ? e.classList.add(i)
            : !t && e.classList.contains(i) && e.classList.remove(i);
        },
        p = (e, t) => {
          if (!e || e.destroyed || !e.params) return;
          let i = t.closest(
            e.isElement ? "swiper-slide" : `.${e.params.slideClass}`
          );
          if (i) {
            let t = i.querySelector(`.${e.params.lazyPreloaderClass}`);
            !t &&
              e.isElement &&
              (i.shadowRoot
                ? (t = i.shadowRoot.querySelector(
                    `.${e.params.lazyPreloaderClass}`
                  ))
                : requestAnimationFrame(() => {
                    i.shadowRoot &&
                      (t = i.shadowRoot.querySelector(
                        `.${e.params.lazyPreloaderClass}`
                      )) &&
                      t.remove();
                  })),
              t && t.remove();
          }
        },
        f = (e, t) => {
          if (!e.slides[t]) return;
          let i = e.slides[t].querySelector('[loading="lazy"]');
          i && i.removeAttribute("loading");
        },
        m = (e) => {
          if (!e || e.destroyed || !e.params) return;
          let t = e.params.lazyPreloadPrevNext,
            i = e.slides.length;
          if (!i || !t || t < 0) return;
          t = Math.min(t, i);
          let r =
              "auto" === e.params.slidesPerView
                ? e.slidesPerViewDynamic()
                : Math.ceil(e.params.slidesPerView),
            n = e.activeIndex;
          if (e.params.grid && e.params.grid.rows > 1) {
            let i = [n - t];
            i.push(...Array.from({ length: t }).map((e, t) => n + r + t)),
              e.slides.forEach((t, r) => {
                i.includes(t.column) && f(e, r);
              });
            return;
          }
          let s = n + r - 1;
          if (e.params.rewind || e.params.loop)
            for (let r = n - t; r <= s + t; r += 1) {
              let t = ((r % i) + i) % i;
              (t < n || t > s) && f(e, t);
            }
          else
            for (
              let r = Math.max(n - t, 0);
              r <= Math.min(s + t, i - 1);
              r += 1
            )
              r !== n && (r > s || r < n) && f(e, r);
        };
      function g(e) {
        let { swiper: t, runCallbacks: i, direction: r, step: n } = e,
          { activeIndex: s, previousIndex: a } = t,
          l = r;
        if (
          (l || (l = s > a ? "next" : s < a ? "prev" : "reset"),
          t.emit(`transition${n}`),
          i && s !== a)
        ) {
          if ("reset" === l) {
            t.emit(`slideResetTransition${n}`);
            return;
          }
          t.emit(`slideChangeTransition${n}`),
            "next" === l
              ? t.emit(`slideNextTransition${n}`)
              : t.emit(`slidePrevTransition${n}`);
        }
      }
      function v(e, t, i) {
        let r = (0, l.a)(),
          { params: n } = e,
          s = n.edgeSwipeDetection,
          a = n.edgeSwipeThreshold;
        return (
          !s ||
          (!(i <= a) && !(i >= r.innerWidth - a)) ||
          ("prevent" === s && (t.preventDefault(), !0))
        );
      }
      function b(e) {
        let t = (0, l.g)(),
          i = e;
        i.originalEvent && (i = i.originalEvent);
        let r = this.touchEventsData;
        if ("pointerdown" === i.type) {
          if (null !== r.pointerId && r.pointerId !== i.pointerId) return;
          r.pointerId = i.pointerId;
        } else
          "touchstart" === i.type &&
            1 === i.targetTouches.length &&
            (r.touchId = i.targetTouches[0].identifier);
        if ("touchstart" === i.type) {
          v(this, i, i.targetTouches[0].pageX);
          return;
        }
        let { params: n, touches: s, enabled: a } = this;
        if (
          !a ||
          (!n.simulateTouch && "mouse" === i.pointerType) ||
          (this.animating && n.preventInteractionOnTransition)
        )
          return;
        !this.animating && n.cssMode && n.loop && this.loopFix();
        let d = i.target;
        if (
          ("wrapper" === n.touchEventsTarget && !(0, o.v)(d, this.wrapperEl)) ||
          ("which" in i && 3 === i.which) ||
          ("button" in i && i.button > 0) ||
          (r.isTouched && r.isMoved)
        )
          return;
        let c = !!n.noSwipingClass && "" !== n.noSwipingClass,
          u = i.composedPath ? i.composedPath() : i.path;
        c && i.target && i.target.shadowRoot && u && (d = u[0]);
        let h = n.noSwipingSelector
            ? n.noSwipingSelector
            : `.${n.noSwipingClass}`,
          p = !!(i.target && i.target.shadowRoot);
        if (
          n.noSwiping &&
          (p
            ? (function (e, t) {
                return (
                  void 0 === t && (t = this),
                  (function t(i) {
                    if (!i || i === (0, l.g)() || i === (0, l.a)()) return null;
                    i.assignedSlot && (i = i.assignedSlot);
                    let r = i.closest(e);
                    return r || i.getRootNode
                      ? r || t(i.getRootNode().host)
                      : null;
                  })(t)
                );
              })(h, d)
            : d.closest(h))
        ) {
          this.allowClick = !0;
          return;
        }
        if (n.swipeHandler && !d.closest(n.swipeHandler)) return;
        (s.currentX = i.pageX), (s.currentY = i.pageY);
        let f = s.currentX,
          m = s.currentY;
        if (!v(this, i, f)) return;
        Object.assign(r, {
          isTouched: !0,
          isMoved: !1,
          allowTouchCallbacks: !0,
          isScrolling: void 0,
          startMoving: void 0,
        }),
          (s.startX = f),
          (s.startY = m),
          (r.touchStartTime = (0, o.d)()),
          (this.allowClick = !0),
          this.updateSize(),
          (this.swipeDirection = void 0),
          n.threshold > 0 && (r.allowThresholdMove = !1);
        let g = !0;
        d.matches(r.focusableElements) &&
          ((g = !1), "SELECT" === d.nodeName && (r.isTouched = !1)),
          t.activeElement &&
            t.activeElement.matches(r.focusableElements) &&
            t.activeElement !== d &&
            ("mouse" === i.pointerType ||
              ("mouse" !== i.pointerType && !d.matches(r.focusableElements))) &&
            t.activeElement.blur();
        let b = g && this.allowTouchMove && n.touchStartPreventDefault;
        (n.touchStartForcePreventDefault || b) &&
          !d.isContentEditable &&
          i.preventDefault(),
          n.freeMode &&
            n.freeMode.enabled &&
            this.freeMode &&
            this.animating &&
            !n.cssMode &&
            this.freeMode.onTouchStart(),
          this.emit("touchStart", i);
      }
      function w(e) {
        let t, i;
        let r = (0, l.g)(),
          n = this.touchEventsData,
          { params: s, touches: a, rtlTranslate: d, enabled: c } = this;
        if (!c || (!s.simulateTouch && "mouse" === e.pointerType)) return;
        let u = e;
        if (
          (u.originalEvent && (u = u.originalEvent),
          "pointermove" === u.type &&
            (null !== n.touchId || u.pointerId !== n.pointerId))
        )
          return;
        if ("touchmove" === u.type) {
          if (
            !(t = [...u.changedTouches].find(
              (e) => e.identifier === n.touchId
            )) ||
            t.identifier !== n.touchId
          )
            return;
        } else t = u;
        if (!n.isTouched) {
          n.startMoving && n.isScrolling && this.emit("touchMoveOpposite", u);
          return;
        }
        let h = t.pageX,
          p = t.pageY;
        if (u.preventedByNestedSwiper) {
          (a.startX = h), (a.startY = p);
          return;
        }
        if (!this.allowTouchMove) {
          u.target.matches(n.focusableElements) || (this.allowClick = !1),
            n.isTouched &&
              (Object.assign(a, {
                startX: h,
                startY: p,
                currentX: h,
                currentY: p,
              }),
              (n.touchStartTime = (0, o.d)()));
          return;
        }
        if (s.touchReleaseOnEdges && !s.loop) {
          if (this.isVertical()) {
            if (
              (p < a.startY && this.translate <= this.maxTranslate()) ||
              (p > a.startY && this.translate >= this.minTranslate())
            ) {
              (n.isTouched = !1), (n.isMoved = !1);
              return;
            }
          } else if (
            (h < a.startX && this.translate <= this.maxTranslate()) ||
            (h > a.startX && this.translate >= this.minTranslate())
          )
            return;
        }
        if (
          (r.activeElement &&
            r.activeElement.matches(n.focusableElements) &&
            r.activeElement !== u.target &&
            "mouse" !== u.pointerType &&
            r.activeElement.blur(),
          r.activeElement &&
            u.target === r.activeElement &&
            u.target.matches(n.focusableElements))
        ) {
          (n.isMoved = !0), (this.allowClick = !1);
          return;
        }
        n.allowTouchCallbacks && this.emit("touchMove", u),
          (a.previousX = a.currentX),
          (a.previousY = a.currentY),
          (a.currentX = h),
          (a.currentY = p);
        let f = a.currentX - a.startX,
          m = a.currentY - a.startY;
        if (
          this.params.threshold &&
          Math.sqrt(f ** 2 + m ** 2) < this.params.threshold
        )
          return;
        if (void 0 === n.isScrolling) {
          let e;
          (this.isHorizontal() && a.currentY === a.startY) ||
          (this.isVertical() && a.currentX === a.startX)
            ? (n.isScrolling = !1)
            : f * f + m * m >= 25 &&
              ((e = (180 * Math.atan2(Math.abs(m), Math.abs(f))) / Math.PI),
              (n.isScrolling = this.isHorizontal()
                ? e > s.touchAngle
                : 90 - e > s.touchAngle));
        }
        if (
          (n.isScrolling && this.emit("touchMoveOpposite", u),
          void 0 === n.startMoving &&
            (a.currentX !== a.startX || a.currentY !== a.startY) &&
            (n.startMoving = !0),
          n.isScrolling ||
            ("touchmove" === u.type && n.preventTouchMoveFromPointerMove))
        ) {
          n.isTouched = !1;
          return;
        }
        if (!n.startMoving) return;
        (this.allowClick = !1),
          !s.cssMode && u.cancelable && u.preventDefault(),
          s.touchMoveStopPropagation && !s.nested && u.stopPropagation();
        let g = this.isHorizontal() ? f : m,
          v = this.isHorizontal()
            ? a.currentX - a.previousX
            : a.currentY - a.previousY;
        s.oneWayMovement &&
          ((g = Math.abs(g) * (d ? 1 : -1)), (v = Math.abs(v) * (d ? 1 : -1))),
          (a.diff = g),
          (g *= s.touchRatio),
          d && ((g = -g), (v = -v));
        let b = this.touchesDirection;
        (this.swipeDirection = g > 0 ? "prev" : "next"),
          (this.touchesDirection = v > 0 ? "prev" : "next");
        let w = this.params.loop && !s.cssMode,
          y =
            ("next" === this.touchesDirection && this.allowSlideNext) ||
            ("prev" === this.touchesDirection && this.allowSlidePrev);
        if (!n.isMoved) {
          if (
            (w && y && this.loopFix({ direction: this.swipeDirection }),
            (n.startTranslate = this.getTranslate()),
            this.setTransition(0),
            this.animating)
          ) {
            let e = new window.CustomEvent("transitionend", {
              bubbles: !0,
              cancelable: !0,
              detail: { bySwiperTouchMove: !0 },
            });
            this.wrapperEl.dispatchEvent(e);
          }
          (n.allowMomentumBounce = !1),
            s.grabCursor &&
              (!0 === this.allowSlideNext || !0 === this.allowSlidePrev) &&
              this.setGrabCursor(!0),
            this.emit("sliderFirstMove", u);
        }
        if (
          (new Date().getTime(),
          n.isMoved &&
            n.allowThresholdMove &&
            b !== this.touchesDirection &&
            w &&
            y &&
            Math.abs(g) >= 1)
        ) {
          Object.assign(a, {
            startX: h,
            startY: p,
            currentX: h,
            currentY: p,
            startTranslate: n.currentTranslate,
          }),
            (n.loopSwapReset = !0),
            (n.startTranslate = n.currentTranslate);
          return;
        }
        this.emit("sliderMove", u),
          (n.isMoved = !0),
          (n.currentTranslate = g + n.startTranslate);
        let x = !0,
          S = s.resistanceRatio;
        if (
          (s.touchReleaseOnEdges && (S = 0),
          g > 0
            ? (w &&
                y &&
                !i &&
                n.allowThresholdMove &&
                n.currentTranslate >
                  (s.centeredSlides
                    ? this.minTranslate() -
                      this.slidesSizesGrid[this.activeIndex + 1] -
                      ("auto" !== s.slidesPerView &&
                      this.slides.length - s.slidesPerView >= 2
                        ? this.slidesSizesGrid[this.activeIndex + 1] +
                          this.params.spaceBetween
                        : 0) -
                      this.params.spaceBetween
                    : this.minTranslate()) &&
                this.loopFix({
                  direction: "prev",
                  setTranslate: !0,
                  activeSlideIndex: 0,
                }),
              n.currentTranslate > this.minTranslate() &&
                ((x = !1),
                s.resistance &&
                  (n.currentTranslate =
                    this.minTranslate() -
                    1 +
                    (-this.minTranslate() + n.startTranslate + g) ** S)))
            : g < 0 &&
              (w &&
                y &&
                !i &&
                n.allowThresholdMove &&
                n.currentTranslate <
                  (s.centeredSlides
                    ? this.maxTranslate() +
                      this.slidesSizesGrid[this.slidesSizesGrid.length - 1] +
                      this.params.spaceBetween +
                      ("auto" !== s.slidesPerView &&
                      this.slides.length - s.slidesPerView >= 2
                        ? this.slidesSizesGrid[
                            this.slidesSizesGrid.length - 1
                          ] + this.params.spaceBetween
                        : 0)
                    : this.maxTranslate()) &&
                this.loopFix({
                  direction: "next",
                  setTranslate: !0,
                  activeSlideIndex:
                    this.slides.length -
                    ("auto" === s.slidesPerView
                      ? this.slidesPerViewDynamic()
                      : Math.ceil(parseFloat(s.slidesPerView, 10))),
                }),
              n.currentTranslate < this.maxTranslate() &&
                ((x = !1),
                s.resistance &&
                  (n.currentTranslate =
                    this.maxTranslate() +
                    1 -
                    (this.maxTranslate() - n.startTranslate - g) ** S))),
          x && (u.preventedByNestedSwiper = !0),
          !this.allowSlideNext &&
            "next" === this.swipeDirection &&
            n.currentTranslate < n.startTranslate &&
            (n.currentTranslate = n.startTranslate),
          !this.allowSlidePrev &&
            "prev" === this.swipeDirection &&
            n.currentTranslate > n.startTranslate &&
            (n.currentTranslate = n.startTranslate),
          this.allowSlidePrev ||
            this.allowSlideNext ||
            (n.currentTranslate = n.startTranslate),
          s.threshold > 0)
        ) {
          if (Math.abs(g) > s.threshold || n.allowThresholdMove) {
            if (!n.allowThresholdMove) {
              (n.allowThresholdMove = !0),
                (a.startX = a.currentX),
                (a.startY = a.currentY),
                (n.currentTranslate = n.startTranslate),
                (a.diff = this.isHorizontal()
                  ? a.currentX - a.startX
                  : a.currentY - a.startY);
              return;
            }
          } else {
            n.currentTranslate = n.startTranslate;
            return;
          }
        }
        s.followFinger &&
          !s.cssMode &&
          (((s.freeMode && s.freeMode.enabled && this.freeMode) ||
            s.watchSlidesProgress) &&
            (this.updateActiveIndex(), this.updateSlidesClasses()),
          s.freeMode &&
            s.freeMode.enabled &&
            this.freeMode &&
            this.freeMode.onTouchMove(),
          this.updateProgress(n.currentTranslate),
          this.setTranslate(n.currentTranslate));
      }
      function y(e) {
        let t, i;
        let r = this,
          n = r.touchEventsData,
          s = e;
        if (
          (s.originalEvent && (s = s.originalEvent),
          "touchend" === s.type || "touchcancel" === s.type)
        ) {
          if (
            !(t = [...s.changedTouches].find(
              (e) => e.identifier === n.touchId
            )) ||
            t.identifier !== n.touchId
          )
            return;
        } else {
          if (null !== n.touchId || s.pointerId !== n.pointerId) return;
          t = s;
        }
        if (
          [
            "pointercancel",
            "pointerout",
            "pointerleave",
            "contextmenu",
          ].includes(s.type) &&
          !(
            ["pointercancel", "contextmenu"].includes(s.type) &&
            (r.browser.isSafari || r.browser.isWebView)
          )
        )
          return;
        (n.pointerId = null), (n.touchId = null);
        let {
          params: a,
          touches: l,
          rtlTranslate: d,
          slidesGrid: c,
          enabled: u,
        } = r;
        if (!u || (!a.simulateTouch && "mouse" === s.pointerType)) return;
        if (
          (n.allowTouchCallbacks && r.emit("touchEnd", s),
          (n.allowTouchCallbacks = !1),
          !n.isTouched)
        ) {
          n.isMoved && a.grabCursor && r.setGrabCursor(!1),
            (n.isMoved = !1),
            (n.startMoving = !1);
          return;
        }
        a.grabCursor &&
          n.isMoved &&
          n.isTouched &&
          (!0 === r.allowSlideNext || !0 === r.allowSlidePrev) &&
          r.setGrabCursor(!1);
        let h = (0, o.d)(),
          p = h - n.touchStartTime;
        if (r.allowClick) {
          let e = s.path || (s.composedPath && s.composedPath());
          r.updateClickedSlide((e && e[0]) || s.target, e),
            r.emit("tap click", s),
            p < 300 &&
              h - n.lastClickTime < 300 &&
              r.emit("doubleTap doubleClick", s);
        }
        if (
          ((n.lastClickTime = (0, o.d)()),
          (0, o.n)(() => {
            r.destroyed || (r.allowClick = !0);
          }),
          !n.isTouched ||
            !n.isMoved ||
            !r.swipeDirection ||
            (0 === l.diff && !n.loopSwapReset) ||
            (n.currentTranslate === n.startTranslate && !n.loopSwapReset))
        ) {
          (n.isTouched = !1), (n.isMoved = !1), (n.startMoving = !1);
          return;
        }
        if (
          ((n.isTouched = !1),
          (n.isMoved = !1),
          (n.startMoving = !1),
          (i = a.followFinger
            ? d
              ? r.translate
              : -r.translate
            : -n.currentTranslate),
          a.cssMode)
        )
          return;
        if (a.freeMode && a.freeMode.enabled) {
          r.freeMode.onTouchEnd({ currentPos: i });
          return;
        }
        let f = i >= -r.maxTranslate() && !r.params.loop,
          m = 0,
          g = r.slidesSizesGrid[0];
        for (
          let e = 0;
          e < c.length;
          e += e < a.slidesPerGroupSkip ? 1 : a.slidesPerGroup
        ) {
          let t = e < a.slidesPerGroupSkip - 1 ? 1 : a.slidesPerGroup;
          void 0 !== c[e + t]
            ? (f || (i >= c[e] && i < c[e + t])) &&
              ((m = e), (g = c[e + t] - c[e]))
            : (f || i >= c[e]) &&
              ((m = e), (g = c[c.length - 1] - c[c.length - 2]));
        }
        let v = null,
          b = null;
        a.rewind &&
          (r.isBeginning
            ? (b =
                a.virtual && a.virtual.enabled && r.virtual
                  ? r.virtual.slides.length - 1
                  : r.slides.length - 1)
            : r.isEnd && (v = 0));
        let w = (i - c[m]) / g,
          y = m < a.slidesPerGroupSkip - 1 ? 1 : a.slidesPerGroup;
        if (p > a.longSwipesMs) {
          if (!a.longSwipes) {
            r.slideTo(r.activeIndex);
            return;
          }
          "next" === r.swipeDirection &&
            (w >= a.longSwipesRatio
              ? r.slideTo(a.rewind && r.isEnd ? v : m + y)
              : r.slideTo(m)),
            "prev" === r.swipeDirection &&
              (w > 1 - a.longSwipesRatio
                ? r.slideTo(m + y)
                : null !== b && w < 0 && Math.abs(w) > a.longSwipesRatio
                ? r.slideTo(b)
                : r.slideTo(m));
        } else {
          if (!a.shortSwipes) {
            r.slideTo(r.activeIndex);
            return;
          }
          r.navigation &&
          (s.target === r.navigation.nextEl || s.target === r.navigation.prevEl)
            ? s.target === r.navigation.nextEl
              ? r.slideTo(m + y)
              : r.slideTo(m)
            : ("next" === r.swipeDirection && r.slideTo(null !== v ? v : m + y),
              "prev" === r.swipeDirection && r.slideTo(null !== b ? b : m));
        }
      }
      function x() {
        let e = this,
          { params: t, el: i } = e;
        if (i && 0 === i.offsetWidth) return;
        t.breakpoints && e.setBreakpoint();
        let { allowSlideNext: r, allowSlidePrev: n, snapGrid: s } = e,
          a = e.virtual && e.params.virtual.enabled;
        (e.allowSlideNext = !0),
          (e.allowSlidePrev = !0),
          e.updateSize(),
          e.updateSlides(),
          e.updateSlidesClasses();
        let l = a && t.loop;
        ("auto" !== t.slidesPerView && !(t.slidesPerView > 1)) ||
        !e.isEnd ||
        e.isBeginning ||
        e.params.centeredSlides ||
        l
          ? e.params.loop && !a
            ? e.slideToLoop(e.realIndex, 0, !1, !0)
            : e.slideTo(e.activeIndex, 0, !1, !0)
          : e.slideTo(e.slides.length - 1, 0, !1, !0),
          e.autoplay &&
            e.autoplay.running &&
            e.autoplay.paused &&
            (clearTimeout(e.autoplay.resizeTimeout),
            (e.autoplay.resizeTimeout = setTimeout(() => {
              e.autoplay &&
                e.autoplay.running &&
                e.autoplay.paused &&
                e.autoplay.resume();
            }, 500))),
          (e.allowSlidePrev = n),
          (e.allowSlideNext = r),
          e.params.watchOverflow && s !== e.snapGrid && e.checkOverflow();
      }
      function S(e) {
        this.enabled &&
          !this.allowClick &&
          (this.params.preventClicks && e.preventDefault(),
          this.params.preventClicksPropagation &&
            this.animating &&
            (e.stopPropagation(), e.stopImmediatePropagation()));
      }
      function E() {
        let { wrapperEl: e, rtlTranslate: t, enabled: i } = this;
        if (!i) return;
        (this.previousTranslate = this.translate),
          this.isHorizontal()
            ? (this.translate = -e.scrollLeft)
            : (this.translate = -e.scrollTop),
          0 === this.translate && (this.translate = 0),
          this.updateActiveIndex(),
          this.updateSlidesClasses();
        let r = this.maxTranslate() - this.minTranslate();
        (0 === r ? 0 : (this.translate - this.minTranslate()) / r) !==
          this.progress &&
          this.updateProgress(t ? -this.translate : this.translate),
          this.emit("setTranslate", this.translate, !1);
      }
      function T(e) {
        p(this, e.target),
          !this.params.cssMode &&
            ("auto" === this.params.slidesPerView || this.params.autoHeight) &&
            this.update();
      }
      function M() {
        !this.documentTouchHandlerProceeded &&
          ((this.documentTouchHandlerProceeded = !0),
          this.params.touchReleaseOnEdges &&
            (this.el.style.touchAction = "auto"));
      }
      let C = (e, t) => {
          let i = (0, l.g)(),
            { params: r, el: n, wrapperEl: s, device: a } = e,
            o = !!r.nested,
            d = "on" === t ? "addEventListener" : "removeEventListener";
          n &&
            "string" != typeof n &&
            (i[d]("touchstart", e.onDocumentTouchStart, {
              passive: !1,
              capture: o,
            }),
            n[d]("touchstart", e.onTouchStart, { passive: !1 }),
            n[d]("pointerdown", e.onTouchStart, { passive: !1 }),
            i[d]("touchmove", e.onTouchMove, { passive: !1, capture: o }),
            i[d]("pointermove", e.onTouchMove, { passive: !1, capture: o }),
            i[d]("touchend", e.onTouchEnd, { passive: !0 }),
            i[d]("pointerup", e.onTouchEnd, { passive: !0 }),
            i[d]("pointercancel", e.onTouchEnd, { passive: !0 }),
            i[d]("touchcancel", e.onTouchEnd, { passive: !0 }),
            i[d]("pointerout", e.onTouchEnd, { passive: !0 }),
            i[d]("pointerleave", e.onTouchEnd, { passive: !0 }),
            i[d]("contextmenu", e.onTouchEnd, { passive: !0 }),
            (r.preventClicks || r.preventClicksPropagation) &&
              n[d]("click", e.onClick, !0),
            r.cssMode && s[d]("scroll", e.onScroll),
            r.updateOnWindowResize
              ? e[t](
                  a.ios || a.android
                    ? "resize orientationchange observerUpdate"
                    : "resize observerUpdate",
                  x,
                  !0
                )
              : e[t]("observerUpdate", x, !0),
            n[d]("load", e.onLoad, { capture: !0 }));
        },
        k = (e, t) => e.grid && t.grid && t.grid.rows > 1;
      var P = {
        init: !0,
        direction: "horizontal",
        oneWayMovement: !1,
        swiperElementNodeName: "SWIPER-CONTAINER",
        touchEventsTarget: "wrapper",
        initialSlide: 0,
        speed: 300,
        cssMode: !1,
        updateOnWindowResize: !0,
        resizeObserver: !0,
        nested: !1,
        createElements: !1,
        eventsPrefix: "swiper",
        enabled: !0,
        focusableElements:
          "input, select, option, textarea, button, video, label",
        width: null,
        height: null,
        preventInteractionOnTransition: !1,
        userAgent: null,
        url: null,
        edgeSwipeDetection: !1,
        edgeSwipeThreshold: 20,
        autoHeight: !1,
        setWrapperSize: !1,
        virtualTranslate: !1,
        effect: "slide",
        breakpoints: void 0,
        breakpointsBase: "window",
        spaceBetween: 0,
        slidesPerView: 1,
        slidesPerGroup: 1,
        slidesPerGroupSkip: 0,
        slidesPerGroupAuto: !1,
        centeredSlides: !1,
        centeredSlidesBounds: !1,
        slidesOffsetBefore: 0,
        slidesOffsetAfter: 0,
        normalizeSlideIndex: !0,
        centerInsufficientSlides: !1,
        watchOverflow: !0,
        roundLengths: !1,
        touchRatio: 1,
        touchAngle: 45,
        simulateTouch: !0,
        shortSwipes: !0,
        longSwipes: !0,
        longSwipesRatio: 0.5,
        longSwipesMs: 300,
        followFinger: !0,
        allowTouchMove: !0,
        threshold: 5,
        touchMoveStopPropagation: !1,
        touchStartPreventDefault: !0,
        touchStartForcePreventDefault: !1,
        touchReleaseOnEdges: !1,
        uniqueNavElements: !0,
        resistance: !0,
        resistanceRatio: 0.85,
        watchSlidesProgress: !1,
        grabCursor: !1,
        preventClicks: !0,
        preventClicksPropagation: !0,
        slideToClickedSlide: !1,
        loop: !1,
        loopAddBlankSlides: !0,
        loopAdditionalSlides: 0,
        loopPreventsSliding: !0,
        rewind: !1,
        allowSlidePrev: !0,
        allowSlideNext: !0,
        swipeHandler: null,
        noSwiping: !0,
        noSwipingClass: "swiper-no-swiping",
        noSwipingSelector: null,
        passiveListeners: !0,
        maxBackfaceHiddenSlides: 10,
        containerModifierClass: "swiper-",
        slideClass: "swiper-slide",
        slideBlankClass: "swiper-slide-blank",
        slideActiveClass: "swiper-slide-active",
        slideVisibleClass: "swiper-slide-visible",
        slideFullyVisibleClass: "swiper-slide-fully-visible",
        slideNextClass: "swiper-slide-next",
        slidePrevClass: "swiper-slide-prev",
        wrapperClass: "swiper-wrapper",
        lazyPreloaderClass: "swiper-lazy-preloader",
        lazyPreloadPrevNext: 0,
        runCallbacksOnInit: !0,
        _emitClasses: !1,
      };
      let O = {
          eventsEmitter: {
            on(e, t, i) {
              let r = this;
              if (!r.eventsListeners || r.destroyed || "function" != typeof t)
                return r;
              let n = i ? "unshift" : "push";
              return (
                e.split(" ").forEach((e) => {
                  r.eventsListeners[e] || (r.eventsListeners[e] = []),
                    r.eventsListeners[e][n](t);
                }),
                r
              );
            },
            once(e, t, i) {
              let r = this;
              if (!r.eventsListeners || r.destroyed || "function" != typeof t)
                return r;
              function n() {
                r.off(e, n), n.__emitterProxy && delete n.__emitterProxy;
                for (var i = arguments.length, s = Array(i), a = 0; a < i; a++)
                  s[a] = arguments[a];
                t.apply(r, s);
              }
              return (n.__emitterProxy = t), r.on(e, n, i);
            },
            onAny(e, t) {
              return (
                !this.eventsListeners ||
                  this.destroyed ||
                  "function" != typeof e ||
                  (0 > this.eventsAnyListeners.indexOf(e) &&
                    this.eventsAnyListeners[t ? "unshift" : "push"](e)),
                this
              );
            },
            offAny(e) {
              if (
                !this.eventsListeners ||
                this.destroyed ||
                !this.eventsAnyListeners
              )
                return this;
              let t = this.eventsAnyListeners.indexOf(e);
              return t >= 0 && this.eventsAnyListeners.splice(t, 1), this;
            },
            off(e, t) {
              let i = this;
              return (
                i.eventsListeners &&
                  !i.destroyed &&
                  i.eventsListeners &&
                  e.split(" ").forEach((e) => {
                    void 0 === t
                      ? (i.eventsListeners[e] = [])
                      : i.eventsListeners[e] &&
                        i.eventsListeners[e].forEach((r, n) => {
                          (r === t ||
                            (r.__emitterProxy && r.__emitterProxy === t)) &&
                            i.eventsListeners[e].splice(n, 1);
                        });
                  }),
                i
              );
            },
            emit() {
              let e, t, i;
              let r = this;
              if (!r.eventsListeners || r.destroyed || !r.eventsListeners)
                return r;
              for (var n = arguments.length, s = Array(n), a = 0; a < n; a++)
                s[a] = arguments[a];
              return (
                "string" == typeof s[0] || Array.isArray(s[0])
                  ? ((e = s[0]), (t = s.slice(1, s.length)), (i = r))
                  : ((e = s[0].events),
                    (t = s[0].data),
                    (i = s[0].context || r)),
                t.unshift(i),
                (Array.isArray(e) ? e : e.split(" ")).forEach((e) => {
                  r.eventsAnyListeners &&
                    r.eventsAnyListeners.length &&
                    r.eventsAnyListeners.forEach((r) => {
                      r.apply(i, [e, ...t]);
                    }),
                    r.eventsListeners &&
                      r.eventsListeners[e] &&
                      r.eventsListeners[e].forEach((e) => {
                        e.apply(i, t);
                      });
                }),
                r
              );
            },
          },
          update: {
            updateSize: function () {
              let e, t;
              let i = this.el;
              (e =
                void 0 !== this.params.width && null !== this.params.width
                  ? this.params.width
                  : i.clientWidth),
                (t =
                  void 0 !== this.params.height && null !== this.params.height
                    ? this.params.height
                    : i.clientHeight),
                (0 === e && this.isHorizontal()) ||
                  (0 === t && this.isVertical()) ||
                  ((e =
                    e -
                    parseInt((0, o.p)(i, "padding-left") || 0, 10) -
                    parseInt((0, o.p)(i, "padding-right") || 0, 10)),
                  (t =
                    t -
                    parseInt((0, o.p)(i, "padding-top") || 0, 10) -
                    parseInt((0, o.p)(i, "padding-bottom") || 0, 10)),
                  Number.isNaN(e) && (e = 0),
                  Number.isNaN(t) && (t = 0),
                  Object.assign(this, {
                    width: e,
                    height: t,
                    size: this.isHorizontal() ? e : t,
                  }));
            },
            updateSlides: function () {
              let e;
              let t = this;
              function i(e, i) {
                return parseFloat(
                  e.getPropertyValue(t.getDirectionLabel(i)) || 0
                );
              }
              let r = t.params,
                {
                  wrapperEl: n,
                  slidesEl: s,
                  size: a,
                  rtlTranslate: l,
                  wrongRTL: d,
                } = t,
                c = t.virtual && r.virtual.enabled,
                u = c ? t.virtual.slides.length : t.slides.length,
                h = (0, o.e)(s, `.${t.params.slideClass}, swiper-slide`),
                p = c ? t.virtual.slides.length : h.length,
                f = [],
                m = [],
                g = [],
                v = r.slidesOffsetBefore;
              "function" == typeof v && (v = r.slidesOffsetBefore.call(t));
              let b = r.slidesOffsetAfter;
              "function" == typeof b && (b = r.slidesOffsetAfter.call(t));
              let w = t.snapGrid.length,
                y = t.slidesGrid.length,
                x = r.spaceBetween,
                S = -v,
                E = 0,
                T = 0;
              if (void 0 === a) return;
              "string" == typeof x && x.indexOf("%") >= 0
                ? (x = (parseFloat(x.replace("%", "")) / 100) * a)
                : "string" == typeof x && (x = parseFloat(x)),
                (t.virtualSize = -x),
                h.forEach((e) => {
                  l ? (e.style.marginLeft = "") : (e.style.marginRight = ""),
                    (e.style.marginBottom = ""),
                    (e.style.marginTop = "");
                }),
                r.centeredSlides &&
                  r.cssMode &&
                  ((0, o.s)(n, "--swiper-centered-offset-before", ""),
                  (0, o.s)(n, "--swiper-centered-offset-after", ""));
              let M = r.grid && r.grid.rows > 1 && t.grid;
              M ? t.grid.initSlides(h) : t.grid && t.grid.unsetSlides();
              let C =
                "auto" === r.slidesPerView &&
                r.breakpoints &&
                Object.keys(r.breakpoints).filter(
                  (e) => void 0 !== r.breakpoints[e].slidesPerView
                ).length > 0;
              for (let n = 0; n < p; n += 1) {
                let s;
                if (
                  ((e = 0),
                  h[n] && (s = h[n]),
                  M && t.grid.updateSlide(n, s, h),
                  !h[n] || "none" !== (0, o.p)(s, "display"))
                ) {
                  if ("auto" === r.slidesPerView) {
                    C && (h[n].style[t.getDirectionLabel("width")] = "");
                    let a = getComputedStyle(s),
                      l = s.style.transform,
                      d = s.style.webkitTransform;
                    if (
                      (l && (s.style.transform = "none"),
                      d && (s.style.webkitTransform = "none"),
                      r.roundLengths)
                    )
                      e = t.isHorizontal()
                        ? (0, o.f)(s, "width", !0)
                        : (0, o.f)(s, "height", !0);
                    else {
                      let t = i(a, "width"),
                        r = i(a, "padding-left"),
                        n = i(a, "padding-right"),
                        l = i(a, "margin-left"),
                        o = i(a, "margin-right"),
                        d = a.getPropertyValue("box-sizing");
                      if (d && "border-box" === d) e = t + l + o;
                      else {
                        let { clientWidth: i, offsetWidth: a } = s;
                        e = t + r + n + l + o + (a - i);
                      }
                    }
                    l && (s.style.transform = l),
                      d && (s.style.webkitTransform = d),
                      r.roundLengths && (e = Math.floor(e));
                  } else
                    (e = (a - (r.slidesPerView - 1) * x) / r.slidesPerView),
                      r.roundLengths && (e = Math.floor(e)),
                      h[n] &&
                        (h[n].style[t.getDirectionLabel("width")] = `${e}px`);
                  h[n] && (h[n].swiperSlideSize = e),
                    g.push(e),
                    r.centeredSlides
                      ? ((S = S + e / 2 + E / 2 + x),
                        0 === E && 0 !== n && (S = S - a / 2 - x),
                        0 === n && (S = S - a / 2 - x),
                        0.001 > Math.abs(S) && (S = 0),
                        r.roundLengths && (S = Math.floor(S)),
                        T % r.slidesPerGroup == 0 && f.push(S),
                        m.push(S))
                      : (r.roundLengths && (S = Math.floor(S)),
                        (T - Math.min(t.params.slidesPerGroupSkip, T)) %
                          t.params.slidesPerGroup ==
                          0 && f.push(S),
                        m.push(S),
                        (S = S + e + x)),
                    (t.virtualSize += e + x),
                    (E = e),
                    (T += 1);
                }
              }
              if (
                ((t.virtualSize = Math.max(t.virtualSize, a) + b),
                l &&
                  d &&
                  ("slide" === r.effect || "coverflow" === r.effect) &&
                  (n.style.width = `${t.virtualSize + x}px`),
                r.setWrapperSize &&
                  (n.style[t.getDirectionLabel("width")] = `${
                    t.virtualSize + x
                  }px`),
                M && t.grid.updateWrapperSize(e, f),
                !r.centeredSlides)
              ) {
                let e = [];
                for (let i = 0; i < f.length; i += 1) {
                  let n = f[i];
                  r.roundLengths && (n = Math.floor(n)),
                    f[i] <= t.virtualSize - a && e.push(n);
                }
                (f = e),
                  Math.floor(t.virtualSize - a) - Math.floor(f[f.length - 1]) >
                    1 && f.push(t.virtualSize - a);
              }
              if (c && r.loop) {
                let e = g[0] + x;
                if (r.slidesPerGroup > 1) {
                  let i = Math.ceil(
                      (t.virtual.slidesBefore + t.virtual.slidesAfter) /
                        r.slidesPerGroup
                    ),
                    n = e * r.slidesPerGroup;
                  for (let e = 0; e < i; e += 1) f.push(f[f.length - 1] + n);
                }
                for (
                  let i = 0;
                  i < t.virtual.slidesBefore + t.virtual.slidesAfter;
                  i += 1
                )
                  1 === r.slidesPerGroup && f.push(f[f.length - 1] + e),
                    m.push(m[m.length - 1] + e),
                    (t.virtualSize += e);
              }
              if ((0 === f.length && (f = [0]), 0 !== x)) {
                let e =
                  t.isHorizontal() && l
                    ? "marginLeft"
                    : t.getDirectionLabel("marginRight");
                h.filter(
                  (e, t) => !r.cssMode || !!r.loop || t !== h.length - 1
                ).forEach((t) => {
                  t.style[e] = `${x}px`;
                });
              }
              if (r.centeredSlides && r.centeredSlidesBounds) {
                let e = 0;
                g.forEach((t) => {
                  e += t + (x || 0);
                });
                let t = (e -= x) > a ? e - a : 0;
                f = f.map((e) => (e <= 0 ? -v : e > t ? t + b : e));
              }
              if (r.centerInsufficientSlides) {
                let e = 0;
                g.forEach((t) => {
                  e += t + (x || 0);
                }),
                  (e -= x);
                let t =
                  (r.slidesOffsetBefore || 0) + (r.slidesOffsetAfter || 0);
                if (e + t < a) {
                  let i = (a - e - t) / 2;
                  f.forEach((e, t) => {
                    f[t] = e - i;
                  }),
                    m.forEach((e, t) => {
                      m[t] = e + i;
                    });
                }
              }
              if (
                (Object.assign(t, {
                  slides: h,
                  snapGrid: f,
                  slidesGrid: m,
                  slidesSizesGrid: g,
                }),
                r.centeredSlides && r.cssMode && !r.centeredSlidesBounds)
              ) {
                (0, o.s)(n, "--swiper-centered-offset-before", `${-f[0]}px`),
                  (0, o.s)(
                    n,
                    "--swiper-centered-offset-after",
                    `${t.size / 2 - g[g.length - 1] / 2}px`
                  );
                let e = -t.snapGrid[0],
                  i = -t.slidesGrid[0];
                (t.snapGrid = t.snapGrid.map((t) => t + e)),
                  (t.slidesGrid = t.slidesGrid.map((e) => e + i));
              }
              if (
                (p !== u && t.emit("slidesLengthChange"),
                f.length !== w &&
                  (t.params.watchOverflow && t.checkOverflow(),
                  t.emit("snapGridLengthChange")),
                m.length !== y && t.emit("slidesGridLengthChange"),
                r.watchSlidesProgress && t.updateSlidesOffset(),
                t.emit("slidesUpdated"),
                !c &&
                  !r.cssMode &&
                  ("slide" === r.effect || "fade" === r.effect))
              ) {
                let e = `${r.containerModifierClass}backface-hidden`,
                  i = t.el.classList.contains(e);
                p <= r.maxBackfaceHiddenSlides
                  ? i || t.el.classList.add(e)
                  : i && t.el.classList.remove(e);
              }
            },
            updateAutoHeight: function (e) {
              let t;
              let i = this,
                r = [],
                n = i.virtual && i.params.virtual.enabled,
                s = 0;
              "number" == typeof e
                ? i.setTransition(e)
                : !0 === e && i.setTransition(i.params.speed);
              let a = (e) =>
                n ? i.slides[i.getSlideIndexByData(e)] : i.slides[e];
              if (
                "auto" !== i.params.slidesPerView &&
                i.params.slidesPerView > 1
              ) {
                if (i.params.centeredSlides)
                  (i.visibleSlides || []).forEach((e) => {
                    r.push(e);
                  });
                else
                  for (t = 0; t < Math.ceil(i.params.slidesPerView); t += 1) {
                    let e = i.activeIndex + t;
                    if (e > i.slides.length && !n) break;
                    r.push(a(e));
                  }
              } else r.push(a(i.activeIndex));
              for (t = 0; t < r.length; t += 1)
                if (void 0 !== r[t]) {
                  let e = r[t].offsetHeight;
                  s = e > s ? e : s;
                }
              (s || 0 === s) && (i.wrapperEl.style.height = `${s}px`);
            },
            updateSlidesOffset: function () {
              let e = this.slides,
                t = this.isElement
                  ? this.isHorizontal()
                    ? this.wrapperEl.offsetLeft
                    : this.wrapperEl.offsetTop
                  : 0;
              for (let i = 0; i < e.length; i += 1)
                e[i].swiperSlideOffset =
                  (this.isHorizontal() ? e[i].offsetLeft : e[i].offsetTop) -
                  t -
                  this.cssOverflowAdjustment();
            },
            updateSlidesProgress: function (e) {
              void 0 === e && (e = (this && this.translate) || 0);
              let t = this.params,
                { slides: i, rtlTranslate: r, snapGrid: n } = this;
              if (0 === i.length) return;
              void 0 === i[0].swiperSlideOffset && this.updateSlidesOffset();
              let s = -e;
              r && (s = e),
                (this.visibleSlidesIndexes = []),
                (this.visibleSlides = []);
              let a = t.spaceBetween;
              "string" == typeof a && a.indexOf("%") >= 0
                ? (a = (parseFloat(a.replace("%", "")) / 100) * this.size)
                : "string" == typeof a && (a = parseFloat(a));
              for (let e = 0; e < i.length; e += 1) {
                let l = i[e],
                  o = l.swiperSlideOffset;
                t.cssMode && t.centeredSlides && (o -= i[0].swiperSlideOffset);
                let d =
                    (s + (t.centeredSlides ? this.minTranslate() : 0) - o) /
                    (l.swiperSlideSize + a),
                  c =
                    (s -
                      n[0] +
                      (t.centeredSlides ? this.minTranslate() : 0) -
                      o) /
                    (l.swiperSlideSize + a),
                  h = -(s - o),
                  p = h + this.slidesSizesGrid[e],
                  f = h >= 0 && h <= this.size - this.slidesSizesGrid[e],
                  m =
                    (h >= 0 && h < this.size - 1) ||
                    (p > 1 && p <= this.size) ||
                    (h <= 0 && p >= this.size);
                m &&
                  (this.visibleSlides.push(l),
                  this.visibleSlidesIndexes.push(e)),
                  u(l, m, t.slideVisibleClass),
                  u(l, f, t.slideFullyVisibleClass),
                  (l.progress = r ? -d : d),
                  (l.originalProgress = r ? -c : c);
              }
            },
            updateProgress: function (e) {
              if (void 0 === e) {
                let t = this.rtlTranslate ? -1 : 1;
                e = (this && this.translate && this.translate * t) || 0;
              }
              let t = this.params,
                i = this.maxTranslate() - this.minTranslate(),
                {
                  progress: r,
                  isBeginning: n,
                  isEnd: s,
                  progressLoop: a,
                } = this,
                l = n,
                o = s;
              if (0 === i) (r = 0), (n = !0), (s = !0);
              else {
                r = (e - this.minTranslate()) / i;
                let t = 1 > Math.abs(e - this.minTranslate()),
                  a = 1 > Math.abs(e - this.maxTranslate());
                (n = t || r <= 0),
                  (s = a || r >= 1),
                  t && (r = 0),
                  a && (r = 1);
              }
              if (t.loop) {
                let t = this.getSlideIndexByData(0),
                  i = this.getSlideIndexByData(this.slides.length - 1),
                  r = this.slidesGrid[t],
                  n = this.slidesGrid[i],
                  s = this.slidesGrid[this.slidesGrid.length - 1],
                  l = Math.abs(e);
                (a = l >= r ? (l - r) / s : (l + s - n) / s) > 1 && (a -= 1);
              }
              Object.assign(this, {
                progress: r,
                progressLoop: a,
                isBeginning: n,
                isEnd: s,
              }),
                (t.watchSlidesProgress || (t.centeredSlides && t.autoHeight)) &&
                  this.updateSlidesProgress(e),
                n && !l && this.emit("reachBeginning toEdge"),
                s && !o && this.emit("reachEnd toEdge"),
                ((l && !n) || (o && !s)) && this.emit("fromEdge"),
                this.emit("progress", r);
            },
            updateSlidesClasses: function () {
              let e, t, i;
              let { slides: r, params: n, slidesEl: s, activeIndex: a } = this,
                l = this.virtual && n.virtual.enabled,
                d = this.grid && n.grid && n.grid.rows > 1,
                c = (e) =>
                  (0, o.e)(s, `.${n.slideClass}${e}, swiper-slide${e}`)[0];
              if (l) {
                if (n.loop) {
                  let t = a - this.virtual.slidesBefore;
                  t < 0 && (t = this.virtual.slides.length + t),
                    t >= this.virtual.slides.length &&
                      (t -= this.virtual.slides.length),
                    (e = c(`[data-swiper-slide-index="${t}"]`));
                } else e = c(`[data-swiper-slide-index="${a}"]`);
              } else
                d
                  ? ((e = r.find((e) => e.column === a)),
                    (i = r.find((e) => e.column === a + 1)),
                    (t = r.find((e) => e.column === a - 1)))
                  : (e = r[a]);
              e &&
                !d &&
                ((i = (0, o.q)(e, `.${n.slideClass}, swiper-slide`)[0]),
                n.loop && !i && (i = r[0]),
                (t = (0, o.r)(e, `.${n.slideClass}, swiper-slide`)[0]),
                n.loop),
                r.forEach((r) => {
                  h(r, r === e, n.slideActiveClass),
                    h(r, r === i, n.slideNextClass),
                    h(r, r === t, n.slidePrevClass);
                }),
                this.emitSlidesClasses();
            },
            updateActiveIndex: function (e) {
              let t, i;
              let r = this,
                n = r.rtlTranslate ? r.translate : -r.translate,
                {
                  snapGrid: s,
                  params: a,
                  activeIndex: l,
                  realIndex: o,
                  snapIndex: d,
                } = r,
                c = e,
                u = (e) => {
                  let t = e - r.virtual.slidesBefore;
                  return (
                    t < 0 && (t = r.virtual.slides.length + t),
                    t >= r.virtual.slides.length &&
                      (t -= r.virtual.slides.length),
                    t
                  );
                };
              if (
                (void 0 === c &&
                  (c = (function (e) {
                    let t;
                    let { slidesGrid: i, params: r } = e,
                      n = e.rtlTranslate ? e.translate : -e.translate;
                    for (let e = 0; e < i.length; e += 1)
                      void 0 !== i[e + 1]
                        ? n >= i[e] && n < i[e + 1] - (i[e + 1] - i[e]) / 2
                          ? (t = e)
                          : n >= i[e] && n < i[e + 1] && (t = e + 1)
                        : n >= i[e] && (t = e);
                    return (
                      r.normalizeSlideIndex &&
                        (t < 0 || void 0 === t) &&
                        (t = 0),
                      t
                    );
                  })(r)),
                s.indexOf(n) >= 0)
              )
                t = s.indexOf(n);
              else {
                let e = Math.min(a.slidesPerGroupSkip, c);
                t = e + Math.floor((c - e) / a.slidesPerGroup);
              }
              if (
                (t >= s.length && (t = s.length - 1), c === l && !r.params.loop)
              ) {
                t !== d && ((r.snapIndex = t), r.emit("snapIndexChange"));
                return;
              }
              if (
                c === l &&
                r.params.loop &&
                r.virtual &&
                r.params.virtual.enabled
              ) {
                r.realIndex = u(c);
                return;
              }
              let h = r.grid && a.grid && a.grid.rows > 1;
              if (r.virtual && a.virtual.enabled && a.loop) i = u(c);
              else if (h) {
                let e = r.slides.find((e) => e.column === c),
                  t = parseInt(e.getAttribute("data-swiper-slide-index"), 10);
                Number.isNaN(t) && (t = Math.max(r.slides.indexOf(e), 0)),
                  (i = Math.floor(t / a.grid.rows));
              } else if (r.slides[c]) {
                let e = r.slides[c].getAttribute("data-swiper-slide-index");
                i = e ? parseInt(e, 10) : c;
              } else i = c;
              Object.assign(r, {
                previousSnapIndex: d,
                snapIndex: t,
                previousRealIndex: o,
                realIndex: i,
                previousIndex: l,
                activeIndex: c,
              }),
                r.initialized && m(r),
                r.emit("activeIndexChange"),
                r.emit("snapIndexChange"),
                (r.initialized || r.params.runCallbacksOnInit) &&
                  (o !== i && r.emit("realIndexChange"), r.emit("slideChange"));
            },
            updateClickedSlide: function (e, t) {
              let i;
              let r = this.params,
                n = e.closest(`.${r.slideClass}, swiper-slide`);
              !n &&
                this.isElement &&
                t &&
                t.length > 1 &&
                t.includes(e) &&
                [...t.slice(t.indexOf(e) + 1, t.length)].forEach((e) => {
                  !n &&
                    e.matches &&
                    e.matches(`.${r.slideClass}, swiper-slide`) &&
                    (n = e);
                });
              let s = !1;
              if (n) {
                for (let e = 0; e < this.slides.length; e += 1)
                  if (this.slides[e] === n) {
                    (s = !0), (i = e);
                    break;
                  }
              }
              if (n && s)
                (this.clickedSlide = n),
                  this.virtual && this.params.virtual.enabled
                    ? (this.clickedIndex = parseInt(
                        n.getAttribute("data-swiper-slide-index"),
                        10
                      ))
                    : (this.clickedIndex = i);
              else {
                (this.clickedSlide = void 0), (this.clickedIndex = void 0);
                return;
              }
              r.slideToClickedSlide &&
                void 0 !== this.clickedIndex &&
                this.clickedIndex !== this.activeIndex &&
                this.slideToClickedSlide();
            },
          },
          translate: {
            getTranslate: function (e) {
              void 0 === e && (e = this.isHorizontal() ? "x" : "y");
              let {
                params: t,
                rtlTranslate: i,
                translate: r,
                wrapperEl: n,
              } = this;
              if (t.virtualTranslate) return i ? -r : r;
              if (t.cssMode) return r;
              let s = (0, o.j)(n, e);
              return (s += this.cssOverflowAdjustment()), i && (s = -s), s || 0;
            },
            setTranslate: function (e, t) {
              let {
                  rtlTranslate: i,
                  params: r,
                  wrapperEl: n,
                  progress: s,
                } = this,
                a = 0,
                l = 0;
              this.isHorizontal() ? (a = i ? -e : e) : (l = e),
                r.roundLengths && ((a = Math.floor(a)), (l = Math.floor(l))),
                (this.previousTranslate = this.translate),
                (this.translate = this.isHorizontal() ? a : l),
                r.cssMode
                  ? (n[this.isHorizontal() ? "scrollLeft" : "scrollTop"] =
                      this.isHorizontal() ? -a : -l)
                  : r.virtualTranslate ||
                    (this.isHorizontal()
                      ? (a -= this.cssOverflowAdjustment())
                      : (l -= this.cssOverflowAdjustment()),
                    (n.style.transform = `translate3d(${a}px, ${l}px, 0px)`));
              let o = this.maxTranslate() - this.minTranslate();
              (0 === o ? 0 : (e - this.minTranslate()) / o) !== s &&
                this.updateProgress(e),
                this.emit("setTranslate", this.translate, t);
            },
            minTranslate: function () {
              return -this.snapGrid[0];
            },
            maxTranslate: function () {
              return -this.snapGrid[this.snapGrid.length - 1];
            },
            translateTo: function (e, t, i, r, n) {
              let s;
              void 0 === e && (e = 0),
                void 0 === t && (t = this.params.speed),
                void 0 === i && (i = !0),
                void 0 === r && (r = !0);
              let a = this,
                { params: l, wrapperEl: d } = a;
              if (a.animating && l.preventInteractionOnTransition) return !1;
              let c = a.minTranslate(),
                u = a.maxTranslate();
              if (
                ((s = r && e > c ? c : r && e < u ? u : e),
                a.updateProgress(s),
                l.cssMode)
              ) {
                let e = a.isHorizontal();
                if (0 === t) d[e ? "scrollLeft" : "scrollTop"] = -s;
                else {
                  if (!a.support.smoothScroll)
                    return (
                      (0, o.t)({
                        swiper: a,
                        targetPosition: -s,
                        side: e ? "left" : "top",
                      }),
                      !0
                    );
                  d.scrollTo({ [e ? "left" : "top"]: -s, behavior: "smooth" });
                }
                return !0;
              }
              return (
                0 === t
                  ? (a.setTransition(0),
                    a.setTranslate(s),
                    i &&
                      (a.emit("beforeTransitionStart", t, n),
                      a.emit("transitionEnd")))
                  : (a.setTransition(t),
                    a.setTranslate(s),
                    i &&
                      (a.emit("beforeTransitionStart", t, n),
                      a.emit("transitionStart")),
                    a.animating ||
                      ((a.animating = !0),
                      a.onTranslateToWrapperTransitionEnd ||
                        (a.onTranslateToWrapperTransitionEnd = function (e) {
                          a &&
                            !a.destroyed &&
                            e.target === this &&
                            (a.wrapperEl.removeEventListener(
                              "transitionend",
                              a.onTranslateToWrapperTransitionEnd
                            ),
                            (a.onTranslateToWrapperTransitionEnd = null),
                            delete a.onTranslateToWrapperTransitionEnd,
                            (a.animating = !1),
                            i && a.emit("transitionEnd"));
                        }),
                      a.wrapperEl.addEventListener(
                        "transitionend",
                        a.onTranslateToWrapperTransitionEnd
                      ))),
                !0
              );
            },
          },
          transition: {
            setTransition: function (e, t) {
              this.params.cssMode ||
                ((this.wrapperEl.style.transitionDuration = `${e}ms`),
                (this.wrapperEl.style.transitionDelay = 0 === e ? "0ms" : "")),
                this.emit("setTransition", e, t);
            },
            transitionStart: function (e, t) {
              void 0 === e && (e = !0);
              let { params: i } = this;
              i.cssMode ||
                (i.autoHeight && this.updateAutoHeight(),
                g({
                  swiper: this,
                  runCallbacks: e,
                  direction: t,
                  step: "Start",
                }));
            },
            transitionEnd: function (e, t) {
              void 0 === e && (e = !0);
              let { params: i } = this;
              (this.animating = !1),
                i.cssMode ||
                  (this.setTransition(0),
                  g({
                    swiper: this,
                    runCallbacks: e,
                    direction: t,
                    step: "End",
                  }));
            },
          },
          slide: {
            slideTo: function (e, t, i, r, n) {
              let s;
              void 0 === e && (e = 0),
                void 0 === i && (i = !0),
                "string" == typeof e && (e = parseInt(e, 10));
              let a = this,
                l = e;
              l < 0 && (l = 0);
              let {
                params: d,
                snapGrid: c,
                slidesGrid: u,
                previousIndex: h,
                activeIndex: p,
                rtlTranslate: f,
                wrapperEl: m,
                enabled: g,
              } = a;
              if (
                (!g && !r && !n) ||
                a.destroyed ||
                (a.animating && d.preventInteractionOnTransition)
              )
                return !1;
              void 0 === t && (t = a.params.speed);
              let v = Math.min(a.params.slidesPerGroupSkip, l),
                b = v + Math.floor((l - v) / a.params.slidesPerGroup);
              b >= c.length && (b = c.length - 1);
              let w = -c[b];
              if (d.normalizeSlideIndex)
                for (let e = 0; e < u.length; e += 1) {
                  let t = -Math.floor(100 * w),
                    i = Math.floor(100 * u[e]),
                    r = Math.floor(100 * u[e + 1]);
                  void 0 !== u[e + 1]
                    ? t >= i && t < r - (r - i) / 2
                      ? (l = e)
                      : t >= i && t < r && (l = e + 1)
                    : t >= i && (l = e);
                }
              if (
                a.initialized &&
                l !== p &&
                ((!a.allowSlideNext &&
                  (f
                    ? w > a.translate && w > a.minTranslate()
                    : w < a.translate && w < a.minTranslate())) ||
                  (!a.allowSlidePrev &&
                    w > a.translate &&
                    w > a.maxTranslate() &&
                    (p || 0) !== l))
              )
                return !1;
              l !== (h || 0) && i && a.emit("beforeSlideChangeStart"),
                a.updateProgress(w),
                (s = l > p ? "next" : l < p ? "prev" : "reset");
              let y = a.virtual && a.params.virtual.enabled;
              if (
                !(y && n) &&
                ((f && -w === a.translate) || (!f && w === a.translate))
              )
                return (
                  a.updateActiveIndex(l),
                  d.autoHeight && a.updateAutoHeight(),
                  a.updateSlidesClasses(),
                  "slide" !== d.effect && a.setTranslate(w),
                  "reset" !== s &&
                    (a.transitionStart(i, s), a.transitionEnd(i, s)),
                  !1
                );
              if (d.cssMode) {
                let e = a.isHorizontal(),
                  i = f ? w : -w;
                if (0 === t)
                  y &&
                    ((a.wrapperEl.style.scrollSnapType = "none"),
                    (a._immediateVirtual = !0)),
                    y &&
                    !a._cssModeVirtualInitialSet &&
                    a.params.initialSlide > 0
                      ? ((a._cssModeVirtualInitialSet = !0),
                        requestAnimationFrame(() => {
                          m[e ? "scrollLeft" : "scrollTop"] = i;
                        }))
                      : (m[e ? "scrollLeft" : "scrollTop"] = i),
                    y &&
                      requestAnimationFrame(() => {
                        (a.wrapperEl.style.scrollSnapType = ""),
                          (a._immediateVirtual = !1);
                      });
                else {
                  if (!a.support.smoothScroll)
                    return (
                      (0, o.t)({
                        swiper: a,
                        targetPosition: i,
                        side: e ? "left" : "top",
                      }),
                      !0
                    );
                  m.scrollTo({ [e ? "left" : "top"]: i, behavior: "smooth" });
                }
                return !0;
              }
              return (
                a.setTransition(t),
                a.setTranslate(w),
                a.updateActiveIndex(l),
                a.updateSlidesClasses(),
                a.emit("beforeTransitionStart", t, r),
                a.transitionStart(i, s),
                0 === t
                  ? a.transitionEnd(i, s)
                  : a.animating ||
                    ((a.animating = !0),
                    a.onSlideToWrapperTransitionEnd ||
                      (a.onSlideToWrapperTransitionEnd = function (e) {
                        a &&
                          !a.destroyed &&
                          e.target === this &&
                          (a.wrapperEl.removeEventListener(
                            "transitionend",
                            a.onSlideToWrapperTransitionEnd
                          ),
                          (a.onSlideToWrapperTransitionEnd = null),
                          delete a.onSlideToWrapperTransitionEnd,
                          a.transitionEnd(i, s));
                      }),
                    a.wrapperEl.addEventListener(
                      "transitionend",
                      a.onSlideToWrapperTransitionEnd
                    )),
                !0
              );
            },
            slideToLoop: function (e, t, i, r) {
              void 0 === e && (e = 0),
                void 0 === i && (i = !0),
                "string" == typeof e && (e = parseInt(e, 10));
              let n = this;
              if (n.destroyed) return;
              void 0 === t && (t = n.params.speed);
              let s = n.grid && n.params.grid && n.params.grid.rows > 1,
                a = e;
              if (n.params.loop) {
                if (n.virtual && n.params.virtual.enabled)
                  a += n.virtual.slidesBefore;
                else {
                  let e;
                  if (s) {
                    let t = a * n.params.grid.rows;
                    e = n.slides.find(
                      (e) => 1 * e.getAttribute("data-swiper-slide-index") === t
                    ).column;
                  } else e = n.getSlideIndexByData(a);
                  let t = s
                      ? Math.ceil(n.slides.length / n.params.grid.rows)
                      : n.slides.length,
                    { centeredSlides: i } = n.params,
                    l = n.params.slidesPerView;
                  "auto" === l
                    ? (l = n.slidesPerViewDynamic())
                    : ((l = Math.ceil(parseFloat(n.params.slidesPerView, 10))),
                      i && l % 2 == 0 && (l += 1));
                  let o = t - e < l;
                  if (
                    (i && (o = o || e < Math.ceil(l / 2)),
                    r &&
                      i &&
                      "auto" !== n.params.slidesPerView &&
                      !s &&
                      (o = !1),
                    o)
                  ) {
                    let r = i
                      ? e < n.activeIndex
                        ? "prev"
                        : "next"
                      : e - n.activeIndex - 1 < n.params.slidesPerView
                      ? "next"
                      : "prev";
                    n.loopFix({
                      direction: r,
                      slideTo: !0,
                      activeSlideIndex: "next" === r ? e + 1 : e - t + 1,
                      slideRealIndex: "next" === r ? n.realIndex : void 0,
                    });
                  }
                  if (s) {
                    let e = a * n.params.grid.rows;
                    a = n.slides.find(
                      (t) => 1 * t.getAttribute("data-swiper-slide-index") === e
                    ).column;
                  } else a = n.getSlideIndexByData(a);
                }
              }
              return (
                requestAnimationFrame(() => {
                  n.slideTo(a, t, i, r);
                }),
                n
              );
            },
            slideNext: function (e, t, i) {
              void 0 === t && (t = !0);
              let r = this,
                { enabled: n, params: s, animating: a } = r;
              if (!n || r.destroyed) return r;
              void 0 === e && (e = r.params.speed);
              let l = s.slidesPerGroup;
              "auto" === s.slidesPerView &&
                1 === s.slidesPerGroup &&
                s.slidesPerGroupAuto &&
                (l = Math.max(r.slidesPerViewDynamic("current", !0), 1));
              let o = r.activeIndex < s.slidesPerGroupSkip ? 1 : l,
                d = r.virtual && s.virtual.enabled;
              if (s.loop) {
                if (a && !d && s.loopPreventsSliding) return !1;
                if (
                  (r.loopFix({ direction: "next" }),
                  (r._clientLeft = r.wrapperEl.clientLeft),
                  r.activeIndex === r.slides.length - 1 && s.cssMode)
                )
                  return (
                    requestAnimationFrame(() => {
                      r.slideTo(r.activeIndex + o, e, t, i);
                    }),
                    !0
                  );
              }
              return s.rewind && r.isEnd
                ? r.slideTo(0, e, t, i)
                : r.slideTo(r.activeIndex + o, e, t, i);
            },
            slidePrev: function (e, t, i) {
              void 0 === t && (t = !0);
              let r = this,
                {
                  params: n,
                  snapGrid: s,
                  slidesGrid: a,
                  rtlTranslate: l,
                  enabled: o,
                  animating: d,
                } = r;
              if (!o || r.destroyed) return r;
              void 0 === e && (e = r.params.speed);
              let c = r.virtual && n.virtual.enabled;
              if (n.loop) {
                if (d && !c && n.loopPreventsSliding) return !1;
                r.loopFix({ direction: "prev" }),
                  (r._clientLeft = r.wrapperEl.clientLeft);
              }
              function u(e) {
                return e < 0 ? -Math.floor(Math.abs(e)) : Math.floor(e);
              }
              let h = u(l ? r.translate : -r.translate),
                p = s.map((e) => u(e)),
                f = s[p.indexOf(h) - 1];
              if (void 0 === f && n.cssMode) {
                let e;
                s.forEach((t, i) => {
                  h >= t && (e = i);
                }),
                  void 0 !== e && (f = s[e > 0 ? e - 1 : e]);
              }
              let m = 0;
              if (
                (void 0 !== f &&
                  ((m = a.indexOf(f)) < 0 && (m = r.activeIndex - 1),
                  "auto" === n.slidesPerView &&
                    1 === n.slidesPerGroup &&
                    n.slidesPerGroupAuto &&
                    (m = Math.max(
                      (m = m - r.slidesPerViewDynamic("previous", !0) + 1),
                      0
                    ))),
                n.rewind && r.isBeginning)
              ) {
                let n =
                  r.params.virtual && r.params.virtual.enabled && r.virtual
                    ? r.virtual.slides.length - 1
                    : r.slides.length - 1;
                return r.slideTo(n, e, t, i);
              }
              return n.loop && 0 === r.activeIndex && n.cssMode
                ? (requestAnimationFrame(() => {
                    r.slideTo(m, e, t, i);
                  }),
                  !0)
                : r.slideTo(m, e, t, i);
            },
            slideReset: function (e, t, i) {
              if ((void 0 === t && (t = !0), !this.destroyed))
                return (
                  void 0 === e && (e = this.params.speed),
                  this.slideTo(this.activeIndex, e, t, i)
                );
            },
            slideToClosest: function (e, t, i, r) {
              if (
                (void 0 === t && (t = !0),
                void 0 === r && (r = 0.5),
                this.destroyed)
              )
                return;
              void 0 === e && (e = this.params.speed);
              let n = this.activeIndex,
                s = Math.min(this.params.slidesPerGroupSkip, n),
                a = s + Math.floor((n - s) / this.params.slidesPerGroup),
                l = this.rtlTranslate ? this.translate : -this.translate;
              if (l >= this.snapGrid[a]) {
                let e = this.snapGrid[a];
                l - e > (this.snapGrid[a + 1] - e) * r &&
                  (n += this.params.slidesPerGroup);
              } else {
                let e = this.snapGrid[a - 1];
                l - e <= (this.snapGrid[a] - e) * r &&
                  (n -= this.params.slidesPerGroup);
              }
              return (
                (n = Math.min(
                  (n = Math.max(n, 0)),
                  this.slidesGrid.length - 1
                )),
                this.slideTo(n, e, t, i)
              );
            },
            slideToClickedSlide: function () {
              let e;
              let t = this;
              if (t.destroyed) return;
              let { params: i, slidesEl: r } = t,
                n =
                  "auto" === i.slidesPerView
                    ? t.slidesPerViewDynamic()
                    : i.slidesPerView,
                s = t.clickedIndex,
                a = t.isElement ? "swiper-slide" : `.${i.slideClass}`;
              if (i.loop) {
                if (t.animating) return;
                (e = parseInt(
                  t.clickedSlide.getAttribute("data-swiper-slide-index"),
                  10
                )),
                  i.centeredSlides
                    ? s < t.loopedSlides - n / 2 ||
                      s > t.slides.length - t.loopedSlides + n / 2
                      ? (t.loopFix(),
                        (s = t.getSlideIndex(
                          (0, o.e)(r, `${a}[data-swiper-slide-index="${e}"]`)[0]
                        )),
                        (0, o.n)(() => {
                          t.slideTo(s);
                        }))
                      : t.slideTo(s)
                    : s > t.slides.length - n
                    ? (t.loopFix(),
                      (s = t.getSlideIndex(
                        (0, o.e)(r, `${a}[data-swiper-slide-index="${e}"]`)[0]
                      )),
                      (0, o.n)(() => {
                        t.slideTo(s);
                      }))
                    : t.slideTo(s);
              } else t.slideTo(s);
            },
          },
          loop: {
            loopCreate: function (e) {
              let t = this,
                { params: i, slidesEl: r } = t;
              if (!i.loop || (t.virtual && t.params.virtual.enabled)) return;
              let n = t.grid && i.grid && i.grid.rows > 1,
                s = i.slidesPerGroup * (n ? i.grid.rows : 1),
                a = t.slides.length % s != 0,
                l = n && t.slides.length % i.grid.rows != 0,
                d = (e) => {
                  for (let r = 0; r < e; r += 1) {
                    let e = t.isElement
                      ? (0, o.c)("swiper-slide", [i.slideBlankClass])
                      : (0, o.c)("div", [i.slideClass, i.slideBlankClass]);
                    t.slidesEl.append(e);
                  }
                };
              a
                ? i.loopAddBlankSlides
                  ? (d(s - (t.slides.length % s)),
                    t.recalcSlides(),
                    t.updateSlides())
                  : (0, o.u)(
                      "Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)"
                    )
                : l &&
                  (i.loopAddBlankSlides
                    ? (d(i.grid.rows - (t.slides.length % i.grid.rows)),
                      t.recalcSlides(),
                      t.updateSlides())
                    : (0, o.u)(
                        "Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)"
                      )),
                (0, o.e)(r, `.${i.slideClass}, swiper-slide`).forEach(
                  (e, t) => {
                    e.setAttribute("data-swiper-slide-index", t);
                  }
                ),
                t.loopFix({
                  slideRealIndex: e,
                  direction: i.centeredSlides ? void 0 : "next",
                });
            },
            loopFix: function (e) {
              let {
                  slideRealIndex: t,
                  slideTo: i = !0,
                  direction: r,
                  setTranslate: n,
                  activeSlideIndex: s,
                  byController: a,
                  byMousewheel: l,
                } = void 0 === e ? {} : e,
                d = this;
              if (!d.params.loop) return;
              d.emit("beforeLoopFix");
              let {
                  slides: c,
                  allowSlidePrev: u,
                  allowSlideNext: h,
                  slidesEl: p,
                  params: f,
                } = d,
                { centeredSlides: m } = f;
              if (
                ((d.allowSlidePrev = !0),
                (d.allowSlideNext = !0),
                d.virtual && f.virtual.enabled)
              ) {
                i &&
                  (f.centeredSlides || 0 !== d.snapIndex
                    ? f.centeredSlides && d.snapIndex < f.slidesPerView
                      ? d.slideTo(
                          d.virtual.slides.length + d.snapIndex,
                          0,
                          !1,
                          !0
                        )
                      : d.snapIndex === d.snapGrid.length - 1 &&
                        d.slideTo(d.virtual.slidesBefore, 0, !1, !0)
                    : d.slideTo(d.virtual.slides.length, 0, !1, !0)),
                  (d.allowSlidePrev = u),
                  (d.allowSlideNext = h),
                  d.emit("loopFix");
                return;
              }
              let g = f.slidesPerView;
              "auto" === g
                ? (g = d.slidesPerViewDynamic())
                : ((g = Math.ceil(parseFloat(f.slidesPerView, 10))),
                  m && g % 2 == 0 && (g += 1));
              let v = f.slidesPerGroupAuto ? g : f.slidesPerGroup,
                b = v;
              b % v != 0 && (b += v - (b % v)),
                (b += f.loopAdditionalSlides),
                (d.loopedSlides = b);
              let w = d.grid && f.grid && f.grid.rows > 1;
              c.length < g + b
                ? (0, o.u)(
                    "Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled and not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters"
                  )
                : w &&
                  "row" === f.grid.fill &&
                  (0, o.u)(
                    "Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`"
                  );
              let y = [],
                x = [],
                S = d.activeIndex;
              void 0 === s
                ? (s = d.getSlideIndex(
                    c.find((e) => e.classList.contains(f.slideActiveClass))
                  ))
                : (S = s);
              let E = "next" === r || !r,
                T = "prev" === r || !r,
                M = 0,
                C = 0,
                k = w ? Math.ceil(c.length / f.grid.rows) : c.length,
                P =
                  (w ? c[s].column : s) +
                  (m && void 0 === n ? -g / 2 + 0.5 : 0);
              if (P < b) {
                M = Math.max(b - P, v);
                for (let e = 0; e < b - P; e += 1) {
                  let t = e - Math.floor(e / k) * k;
                  if (w) {
                    let e = k - t - 1;
                    for (let t = c.length - 1; t >= 0; t -= 1)
                      c[t].column === e && y.push(t);
                  } else y.push(k - t - 1);
                }
              } else if (P + g > k - b) {
                C = Math.max(P - (k - 2 * b), v);
                for (let e = 0; e < C; e += 1) {
                  let t = e - Math.floor(e / k) * k;
                  w
                    ? c.forEach((e, i) => {
                        e.column === t && x.push(i);
                      })
                    : x.push(t);
                }
              }
              if (
                ((d.__preventObserver__ = !0),
                requestAnimationFrame(() => {
                  d.__preventObserver__ = !1;
                }),
                T &&
                  y.forEach((e) => {
                    (c[e].swiperLoopMoveDOM = !0),
                      p.prepend(c[e]),
                      (c[e].swiperLoopMoveDOM = !1);
                  }),
                E &&
                  x.forEach((e) => {
                    (c[e].swiperLoopMoveDOM = !0),
                      p.append(c[e]),
                      (c[e].swiperLoopMoveDOM = !1);
                  }),
                d.recalcSlides(),
                "auto" === f.slidesPerView
                  ? d.updateSlides()
                  : w &&
                    ((y.length > 0 && T) || (x.length > 0 && E)) &&
                    d.slides.forEach((e, t) => {
                      d.grid.updateSlide(t, e, d.slides);
                    }),
                f.watchSlidesProgress && d.updateSlidesOffset(),
                i)
              ) {
                if (y.length > 0 && T) {
                  if (void 0 === t) {
                    let e = d.slidesGrid[S],
                      t = d.slidesGrid[S + M] - e;
                    l
                      ? d.setTranslate(d.translate - t)
                      : (d.slideTo(S + Math.ceil(M), 0, !1, !0),
                        n &&
                          ((d.touchEventsData.startTranslate =
                            d.touchEventsData.startTranslate - t),
                          (d.touchEventsData.currentTranslate =
                            d.touchEventsData.currentTranslate - t)));
                  } else if (n) {
                    let e = w ? y.length / f.grid.rows : y.length;
                    d.slideTo(d.activeIndex + e, 0, !1, !0),
                      (d.touchEventsData.currentTranslate = d.translate);
                  }
                } else if (x.length > 0 && E) {
                  if (void 0 === t) {
                    let e = d.slidesGrid[S],
                      t = d.slidesGrid[S - C] - e;
                    l
                      ? d.setTranslate(d.translate - t)
                      : (d.slideTo(S - C, 0, !1, !0),
                        n &&
                          ((d.touchEventsData.startTranslate =
                            d.touchEventsData.startTranslate - t),
                          (d.touchEventsData.currentTranslate =
                            d.touchEventsData.currentTranslate - t)));
                  } else {
                    let e = w ? x.length / f.grid.rows : x.length;
                    d.slideTo(d.activeIndex - e, 0, !1, !0);
                  }
                }
              }
              if (
                ((d.allowSlidePrev = u),
                (d.allowSlideNext = h),
                d.controller && d.controller.control && !a)
              ) {
                let e = {
                  slideRealIndex: t,
                  direction: r,
                  setTranslate: n,
                  activeSlideIndex: s,
                  byController: !0,
                };
                Array.isArray(d.controller.control)
                  ? d.controller.control.forEach((t) => {
                      !t.destroyed &&
                        t.params.loop &&
                        t.loopFix({
                          ...e,
                          slideTo:
                            t.params.slidesPerView === f.slidesPerView && i,
                        });
                    })
                  : d.controller.control instanceof d.constructor &&
                    d.controller.control.params.loop &&
                    d.controller.control.loopFix({
                      ...e,
                      slideTo:
                        d.controller.control.params.slidesPerView ===
                          f.slidesPerView && i,
                    });
              }
              d.emit("loopFix");
            },
            loopDestroy: function () {
              let { params: e, slidesEl: t } = this;
              if (!e.loop || (this.virtual && this.params.virtual.enabled))
                return;
              this.recalcSlides();
              let i = [];
              this.slides.forEach((e) => {
                i[
                  void 0 === e.swiperSlideIndex
                    ? 1 * e.getAttribute("data-swiper-slide-index")
                    : e.swiperSlideIndex
                ] = e;
              }),
                this.slides.forEach((e) => {
                  e.removeAttribute("data-swiper-slide-index");
                }),
                i.forEach((e) => {
                  t.append(e);
                }),
                this.recalcSlides(),
                this.slideTo(this.realIndex, 0);
            },
          },
          grabCursor: {
            setGrabCursor: function (e) {
              let t = this;
              if (
                !t.params.simulateTouch ||
                (t.params.watchOverflow && t.isLocked) ||
                t.params.cssMode
              )
                return;
              let i =
                "container" === t.params.touchEventsTarget ? t.el : t.wrapperEl;
              t.isElement && (t.__preventObserver__ = !0),
                (i.style.cursor = "move"),
                (i.style.cursor = e ? "grabbing" : "grab"),
                t.isElement &&
                  requestAnimationFrame(() => {
                    t.__preventObserver__ = !1;
                  });
            },
            unsetGrabCursor: function () {
              let e = this;
              (e.params.watchOverflow && e.isLocked) ||
                e.params.cssMode ||
                (e.isElement && (e.__preventObserver__ = !0),
                (e[
                  "container" === e.params.touchEventsTarget
                    ? "el"
                    : "wrapperEl"
                ].style.cursor = ""),
                e.isElement &&
                  requestAnimationFrame(() => {
                    e.__preventObserver__ = !1;
                  }));
            },
          },
          events: {
            attachEvents: function () {
              let { params: e } = this;
              (this.onTouchStart = b.bind(this)),
                (this.onTouchMove = w.bind(this)),
                (this.onTouchEnd = y.bind(this)),
                (this.onDocumentTouchStart = M.bind(this)),
                e.cssMode && (this.onScroll = E.bind(this)),
                (this.onClick = S.bind(this)),
                (this.onLoad = T.bind(this)),
                C(this, "on");
            },
            detachEvents: function () {
              C(this, "off");
            },
          },
          breakpoints: {
            setBreakpoint: function () {
              let e = this,
                { realIndex: t, initialized: i, params: r, el: n } = e,
                s = r.breakpoints;
              if (!s || (s && 0 === Object.keys(s).length)) return;
              let a = (0, l.g)(),
                d =
                  "window" !== r.breakpointsBase && r.breakpointsBase
                    ? "container"
                    : r.breakpointsBase,
                c =
                  ["window", "container"].includes(r.breakpointsBase) ||
                  !r.breakpointsBase
                    ? e.el
                    : a.querySelector(r.breakpointsBase),
                u = e.getBreakpoint(s, d, c);
              if (!u || e.currentBreakpoint === u) return;
              let h = (u in s ? s[u] : void 0) || e.originalParams,
                p = k(e, r),
                f = k(e, h),
                m = e.params.grabCursor,
                g = h.grabCursor,
                v = r.enabled;
              p && !f
                ? (n.classList.remove(
                    `${r.containerModifierClass}grid`,
                    `${r.containerModifierClass}grid-column`
                  ),
                  e.emitContainerClasses())
                : !p &&
                  f &&
                  (n.classList.add(`${r.containerModifierClass}grid`),
                  ((h.grid.fill && "column" === h.grid.fill) ||
                    (!h.grid.fill && "column" === r.grid.fill)) &&
                    n.classList.add(`${r.containerModifierClass}grid-column`),
                  e.emitContainerClasses()),
                m && !g ? e.unsetGrabCursor() : !m && g && e.setGrabCursor(),
                ["navigation", "pagination", "scrollbar"].forEach((t) => {
                  if (void 0 === h[t]) return;
                  let i = r[t] && r[t].enabled,
                    n = h[t] && h[t].enabled;
                  i && !n && e[t].disable(), !i && n && e[t].enable();
                });
              let b = h.direction && h.direction !== r.direction,
                w = r.loop && (h.slidesPerView !== r.slidesPerView || b),
                y = r.loop;
              b && i && e.changeDirection(), (0, o.w)(e.params, h);
              let x = e.params.enabled,
                S = e.params.loop;
              Object.assign(e, {
                allowTouchMove: e.params.allowTouchMove,
                allowSlideNext: e.params.allowSlideNext,
                allowSlidePrev: e.params.allowSlidePrev,
              }),
                v && !x ? e.disable() : !v && x && e.enable(),
                (e.currentBreakpoint = u),
                e.emit("_beforeBreakpoint", h),
                i &&
                  (w
                    ? (e.loopDestroy(), e.loopCreate(t), e.updateSlides())
                    : !y && S
                    ? (e.loopCreate(t), e.updateSlides())
                    : y && !S && e.loopDestroy()),
                e.emit("breakpoint", h);
            },
            getBreakpoint: function (e, t, i) {
              if (
                (void 0 === t && (t = "window"),
                !e || ("container" === t && !i))
              )
                return;
              let r = !1,
                n = (0, l.a)(),
                s = "window" === t ? n.innerHeight : i.clientHeight,
                a = Object.keys(e).map((e) =>
                  "string" == typeof e && 0 === e.indexOf("@")
                    ? { value: s * parseFloat(e.substr(1)), point: e }
                    : { value: e, point: e }
                );
              a.sort((e, t) => parseInt(e.value, 10) - parseInt(t.value, 10));
              for (let e = 0; e < a.length; e += 1) {
                let { point: s, value: l } = a[e];
                "window" === t
                  ? n.matchMedia(`(min-width: ${l}px)`).matches && (r = s)
                  : l <= i.clientWidth && (r = s);
              }
              return r || "max";
            },
          },
          checkOverflow: {
            checkOverflow: function () {
              let { isLocked: e, params: t } = this,
                { slidesOffsetBefore: i } = t;
              if (i) {
                let e = this.slides.length - 1,
                  t = this.slidesGrid[e] + this.slidesSizesGrid[e] + 2 * i;
                this.isLocked = this.size > t;
              } else this.isLocked = 1 === this.snapGrid.length;
              !0 === t.allowSlideNext && (this.allowSlideNext = !this.isLocked),
                !0 === t.allowSlidePrev &&
                  (this.allowSlidePrev = !this.isLocked),
                e && e !== this.isLocked && (this.isEnd = !1),
                e !== this.isLocked &&
                  this.emit(this.isLocked ? "lock" : "unlock");
            },
          },
          classes: {
            addClasses: function () {
              let { classNames: e, params: t, rtl: i, el: r, device: n } = this,
                s = (function (e, t) {
                  let i = [];
                  return (
                    e.forEach((e) => {
                      "object" == typeof e
                        ? Object.keys(e).forEach((r) => {
                            e[r] && i.push(t + r);
                          })
                        : "string" == typeof e && i.push(t + e);
                    }),
                    i
                  );
                })(
                  [
                    "initialized",
                    t.direction,
                    { "free-mode": this.params.freeMode && t.freeMode.enabled },
                    { autoheight: t.autoHeight },
                    { rtl: i },
                    { grid: t.grid && t.grid.rows > 1 },
                    {
                      "grid-column":
                        t.grid && t.grid.rows > 1 && "column" === t.grid.fill,
                    },
                    { android: n.android },
                    { ios: n.ios },
                    { "css-mode": t.cssMode },
                    { centered: t.cssMode && t.centeredSlides },
                    { "watch-progress": t.watchSlidesProgress },
                  ],
                  t.containerModifierClass
                );
              e.push(...s), r.classList.add(...e), this.emitContainerClasses();
            },
            removeClasses: function () {
              let { el: e, classNames: t } = this;
              e &&
                "string" != typeof e &&
                (e.classList.remove(...t), this.emitContainerClasses());
            },
          },
        },
        _ = {};
      class L {
        constructor() {
          let e, t;
          for (var i = arguments.length, r = Array(i), n = 0; n < i; n++)
            r[n] = arguments[n];
          1 === r.length &&
          r[0].constructor &&
          "Object" === Object.prototype.toString.call(r[0]).slice(8, -1)
            ? (t = r[0])
            : ([e, t] = r),
            t || (t = {}),
            (t = (0, o.w)({}, t)),
            e && !t.el && (t.el = e);
          let a = (0, l.g)();
          if (
            t.el &&
            "string" == typeof t.el &&
            a.querySelectorAll(t.el).length > 1
          ) {
            let e = [];
            return (
              a.querySelectorAll(t.el).forEach((i) => {
                let r = (0, o.w)({}, t, { el: i });
                e.push(new L(r));
              }),
              e
            );
          }
          let u = this;
          (u.__swiper__ = !0),
            (u.support = d()),
            (u.device = c({ userAgent: t.userAgent })),
            (u.browser =
              (s ||
                (s = (function () {
                  let e = (0, l.a)(),
                    t = c(),
                    i = !1;
                  function r() {
                    let t = e.navigator.userAgent.toLowerCase();
                    return (
                      t.indexOf("safari") >= 0 &&
                      0 > t.indexOf("chrome") &&
                      0 > t.indexOf("android")
                    );
                  }
                  if (r()) {
                    let t = String(e.navigator.userAgent);
                    if (t.includes("Version/")) {
                      let [e, r] = t
                        .split("Version/")[1]
                        .split(" ")[0]
                        .split(".")
                        .map((e) => Number(e));
                      i = e < 16 || (16 === e && r < 2);
                    }
                  }
                  let n = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(
                      e.navigator.userAgent
                    ),
                    s = r(),
                    a = s || (n && t.ios);
                  return {
                    isSafari: i || s,
                    needPerspectiveFix: i,
                    need3dFix: a,
                    isWebView: n,
                  };
                })()),
              s)),
            (u.eventsListeners = {}),
            (u.eventsAnyListeners = []),
            (u.modules = [...u.__modules__]),
            t.modules &&
              Array.isArray(t.modules) &&
              u.modules.push(...t.modules);
          let h = {};
          u.modules.forEach((e) => {
            var i;
            e({
              params: t,
              swiper: u,
              extendParams:
                ((i = t),
                function (e) {
                  void 0 === e && (e = {});
                  let t = Object.keys(e)[0],
                    r = e[t];
                  if (
                    "object" != typeof r ||
                    null === r ||
                    (!0 === i[t] && (i[t] = { enabled: !0 }),
                    "navigation" === t &&
                      i[t] &&
                      i[t].enabled &&
                      !i[t].prevEl &&
                      !i[t].nextEl &&
                      (i[t].auto = !0),
                    ["pagination", "scrollbar"].indexOf(t) >= 0 &&
                      i[t] &&
                      i[t].enabled &&
                      !i[t].el &&
                      (i[t].auto = !0),
                    !(t in i && "enabled" in r))
                  ) {
                    (0, o.w)(h, e);
                    return;
                  }
                  "object" != typeof i[t] ||
                    "enabled" in i[t] ||
                    (i[t].enabled = !0),
                    i[t] || (i[t] = { enabled: !1 }),
                    (0, o.w)(h, e);
                }),
              on: u.on.bind(u),
              once: u.once.bind(u),
              off: u.off.bind(u),
              emit: u.emit.bind(u),
            });
          });
          let p = (0, o.w)({}, P, h);
          return (
            (u.params = (0, o.w)({}, p, _, t)),
            (u.originalParams = (0, o.w)({}, u.params)),
            (u.passedParams = (0, o.w)({}, t)),
            u.params &&
              u.params.on &&
              Object.keys(u.params.on).forEach((e) => {
                u.on(e, u.params.on[e]);
              }),
            u.params && u.params.onAny && u.onAny(u.params.onAny),
            Object.assign(u, {
              enabled: u.params.enabled,
              el: e,
              classNames: [],
              slides: [],
              slidesGrid: [],
              snapGrid: [],
              slidesSizesGrid: [],
              isHorizontal: () => "horizontal" === u.params.direction,
              isVertical: () => "vertical" === u.params.direction,
              activeIndex: 0,
              realIndex: 0,
              isBeginning: !0,
              isEnd: !1,
              translate: 0,
              previousTranslate: 0,
              progress: 0,
              velocity: 0,
              animating: !1,
              cssOverflowAdjustment() {
                return 8388608 * Math.trunc(this.translate / 8388608);
              },
              allowSlideNext: u.params.allowSlideNext,
              allowSlidePrev: u.params.allowSlidePrev,
              touchEventsData: {
                isTouched: void 0,
                isMoved: void 0,
                allowTouchCallbacks: void 0,
                touchStartTime: void 0,
                isScrolling: void 0,
                currentTranslate: void 0,
                startTranslate: void 0,
                allowThresholdMove: void 0,
                focusableElements: u.params.focusableElements,
                lastClickTime: 0,
                clickTimeout: void 0,
                velocities: [],
                allowMomentumBounce: void 0,
                startMoving: void 0,
                pointerId: null,
                touchId: null,
              },
              allowClick: !0,
              allowTouchMove: u.params.allowTouchMove,
              touches: {
                startX: 0,
                startY: 0,
                currentX: 0,
                currentY: 0,
                diff: 0,
              },
              imagesToLoad: [],
              imagesLoaded: 0,
            }),
            u.emit("_swiper"),
            u.params.init && u.init(),
            u
          );
        }
        getDirectionLabel(e) {
          return this.isHorizontal()
            ? e
            : {
                width: "height",
                "margin-top": "margin-left",
                "margin-bottom ": "margin-right",
                "margin-left": "margin-top",
                "margin-right": "margin-bottom",
                "padding-left": "padding-top",
                "padding-right": "padding-bottom",
                marginRight: "marginBottom",
              }[e];
        }
        getSlideIndex(e) {
          let { slidesEl: t, params: i } = this,
            r = (0, o.e)(t, `.${i.slideClass}, swiper-slide`),
            n = (0, o.h)(r[0]);
          return (0, o.h)(e) - n;
        }
        getSlideIndexByData(e) {
          return this.getSlideIndex(
            this.slides.find(
              (t) => 1 * t.getAttribute("data-swiper-slide-index") === e
            )
          );
        }
        recalcSlides() {
          let { slidesEl: e, params: t } = this;
          this.slides = (0, o.e)(e, `.${t.slideClass}, swiper-slide`);
        }
        enable() {
          this.enabled ||
            ((this.enabled = !0),
            this.params.grabCursor && this.setGrabCursor(),
            this.emit("enable"));
        }
        disable() {
          this.enabled &&
            ((this.enabled = !1),
            this.params.grabCursor && this.unsetGrabCursor(),
            this.emit("disable"));
        }
        setProgress(e, t) {
          e = Math.min(Math.max(e, 0), 1);
          let i = this.minTranslate(),
            r = (this.maxTranslate() - i) * e + i;
          this.translateTo(r, void 0 === t ? 0 : t),
            this.updateActiveIndex(),
            this.updateSlidesClasses();
        }
        emitContainerClasses() {
          let e = this;
          if (!e.params._emitClasses || !e.el) return;
          let t = e.el.className
            .split(" ")
            .filter(
              (t) =>
                0 === t.indexOf("swiper") ||
                0 === t.indexOf(e.params.containerModifierClass)
            );
          e.emit("_containerClasses", t.join(" "));
        }
        getSlideClasses(e) {
          let t = this;
          return t.destroyed
            ? ""
            : e.className
                .split(" ")
                .filter(
                  (e) =>
                    0 === e.indexOf("swiper-slide") ||
                    0 === e.indexOf(t.params.slideClass)
                )
                .join(" ");
        }
        emitSlidesClasses() {
          let e = this;
          if (!e.params._emitClasses || !e.el) return;
          let t = [];
          e.slides.forEach((i) => {
            let r = e.getSlideClasses(i);
            t.push({ slideEl: i, classNames: r }), e.emit("_slideClass", i, r);
          }),
            e.emit("_slideClasses", t);
        }
        slidesPerViewDynamic(e, t) {
          void 0 === e && (e = "current"), void 0 === t && (t = !1);
          let {
              params: i,
              slides: r,
              slidesGrid: n,
              slidesSizesGrid: s,
              size: a,
              activeIndex: l,
            } = this,
            o = 1;
          if ("number" == typeof i.slidesPerView) return i.slidesPerView;
          if (i.centeredSlides) {
            let e,
              t = r[l] ? Math.ceil(r[l].swiperSlideSize) : 0;
            for (let i = l + 1; i < r.length; i += 1)
              r[i] &&
                !e &&
                ((t += Math.ceil(r[i].swiperSlideSize)),
                (o += 1),
                t > a && (e = !0));
            for (let i = l - 1; i >= 0; i -= 1)
              r[i] &&
                !e &&
                ((t += r[i].swiperSlideSize), (o += 1), t > a && (e = !0));
          } else if ("current" === e)
            for (let e = l + 1; e < r.length; e += 1)
              (t ? n[e] + s[e] - n[l] < a : n[e] - n[l] < a) && (o += 1);
          else for (let e = l - 1; e >= 0; e -= 1) n[l] - n[e] < a && (o += 1);
          return o;
        }
        update() {
          let e;
          let t = this;
          if (!t || t.destroyed) return;
          let { snapGrid: i, params: r } = t;
          function n() {
            let e = Math.min(
              Math.max(
                t.rtlTranslate ? -1 * t.translate : t.translate,
                t.maxTranslate()
              ),
              t.minTranslate()
            );
            t.setTranslate(e), t.updateActiveIndex(), t.updateSlidesClasses();
          }
          if (
            (r.breakpoints && t.setBreakpoint(),
            [...t.el.querySelectorAll('[loading="lazy"]')].forEach((e) => {
              e.complete && p(t, e);
            }),
            t.updateSize(),
            t.updateSlides(),
            t.updateProgress(),
            t.updateSlidesClasses(),
            r.freeMode && r.freeMode.enabled && !r.cssMode)
          )
            n(), r.autoHeight && t.updateAutoHeight();
          else {
            if (
              ("auto" === r.slidesPerView || r.slidesPerView > 1) &&
              t.isEnd &&
              !r.centeredSlides
            ) {
              let i =
                t.virtual && r.virtual.enabled ? t.virtual.slides : t.slides;
              e = t.slideTo(i.length - 1, 0, !1, !0);
            } else e = t.slideTo(t.activeIndex, 0, !1, !0);
            e || n();
          }
          r.watchOverflow && i !== t.snapGrid && t.checkOverflow(),
            t.emit("update");
        }
        changeDirection(e, t) {
          void 0 === t && (t = !0);
          let i = this.params.direction;
          return (
            e || (e = "horizontal" === i ? "vertical" : "horizontal"),
            e === i ||
              ("horizontal" !== e && "vertical" !== e) ||
              (this.el.classList.remove(
                `${this.params.containerModifierClass}${i}`
              ),
              this.el.classList.add(
                `${this.params.containerModifierClass}${e}`
              ),
              this.emitContainerClasses(),
              (this.params.direction = e),
              this.slides.forEach((t) => {
                "vertical" === e ? (t.style.width = "") : (t.style.height = "");
              }),
              this.emit("changeDirection"),
              t && this.update()),
            this
          );
        }
        changeLanguageDirection(e) {
          (!this.rtl || "rtl" !== e) &&
            (this.rtl || "ltr" !== e) &&
            ((this.rtl = "rtl" === e),
            (this.rtlTranslate =
              "horizontal" === this.params.direction && this.rtl),
            this.rtl
              ? (this.el.classList.add(
                  `${this.params.containerModifierClass}rtl`
                ),
                (this.el.dir = "rtl"))
              : (this.el.classList.remove(
                  `${this.params.containerModifierClass}rtl`
                ),
                (this.el.dir = "ltr")),
            this.update());
        }
        mount(e) {
          let t = this;
          if (t.mounted) return !0;
          let i = e || t.params.el;
          if (("string" == typeof i && (i = document.querySelector(i)), !i))
            return !1;
          (i.swiper = t),
            i.parentNode &&
              i.parentNode.host &&
              i.parentNode.host.nodeName ===
                t.params.swiperElementNodeName.toUpperCase() &&
              (t.isElement = !0);
          let r = () =>
              `.${(t.params.wrapperClass || "").trim().split(" ").join(".")}`,
            n =
              i && i.shadowRoot && i.shadowRoot.querySelector
                ? i.shadowRoot.querySelector(r())
                : (0, o.e)(i, r())[0];
          return (
            !n &&
              t.params.createElements &&
              ((n = (0, o.c)("div", t.params.wrapperClass)),
              i.append(n),
              (0, o.e)(i, `.${t.params.slideClass}`).forEach((e) => {
                n.append(e);
              })),
            Object.assign(t, {
              el: i,
              wrapperEl: n,
              slidesEl:
                t.isElement && !i.parentNode.host.slideSlots
                  ? i.parentNode.host
                  : n,
              hostEl: t.isElement ? i.parentNode.host : i,
              mounted: !0,
              rtl:
                "rtl" === i.dir.toLowerCase() ||
                "rtl" === (0, o.p)(i, "direction"),
              rtlTranslate:
                "horizontal" === t.params.direction &&
                ("rtl" === i.dir.toLowerCase() ||
                  "rtl" === (0, o.p)(i, "direction")),
              wrongRTL: "-webkit-box" === (0, o.p)(n, "display"),
            }),
            !0
          );
        }
        init(e) {
          let t = this;
          if (t.initialized || !1 === t.mount(e)) return t;
          t.emit("beforeInit"),
            t.params.breakpoints && t.setBreakpoint(),
            t.addClasses(),
            t.updateSize(),
            t.updateSlides(),
            t.params.watchOverflow && t.checkOverflow(),
            t.params.grabCursor && t.enabled && t.setGrabCursor(),
            t.params.loop && t.virtual && t.params.virtual.enabled
              ? t.slideTo(
                  t.params.initialSlide + t.virtual.slidesBefore,
                  0,
                  t.params.runCallbacksOnInit,
                  !1,
                  !0
                )
              : t.slideTo(
                  t.params.initialSlide,
                  0,
                  t.params.runCallbacksOnInit,
                  !1,
                  !0
                ),
            t.params.loop && t.loopCreate(),
            t.attachEvents();
          let i = [...t.el.querySelectorAll('[loading="lazy"]')];
          return (
            t.isElement &&
              i.push(...t.hostEl.querySelectorAll('[loading="lazy"]')),
            i.forEach((e) => {
              e.complete
                ? p(t, e)
                : e.addEventListener("load", (e) => {
                    p(t, e.target);
                  });
            }),
            m(t),
            (t.initialized = !0),
            m(t),
            t.emit("init"),
            t.emit("afterInit"),
            t
          );
        }
        destroy(e, t) {
          void 0 === e && (e = !0), void 0 === t && (t = !0);
          let i = this,
            { params: r, el: n, wrapperEl: s, slides: a } = i;
          return (
            void 0 === i.params ||
              i.destroyed ||
              (i.emit("beforeDestroy"),
              (i.initialized = !1),
              i.detachEvents(),
              r.loop && i.loopDestroy(),
              t &&
                (i.removeClasses(),
                n && "string" != typeof n && n.removeAttribute("style"),
                s && s.removeAttribute("style"),
                a &&
                  a.length &&
                  a.forEach((e) => {
                    e.classList.remove(
                      r.slideVisibleClass,
                      r.slideFullyVisibleClass,
                      r.slideActiveClass,
                      r.slideNextClass,
                      r.slidePrevClass
                    ),
                      e.removeAttribute("style"),
                      e.removeAttribute("data-swiper-slide-index");
                  })),
              i.emit("destroy"),
              Object.keys(i.eventsListeners).forEach((e) => {
                i.off(e);
              }),
              !1 !== e &&
                (i.el && "string" != typeof i.el && (i.el.swiper = null),
                (0, o.x)(i)),
              (i.destroyed = !0)),
            null
          );
        }
        static extendDefaults(e) {
          (0, o.w)(_, e);
        }
        static get extendedDefaults() {
          return _;
        }
        static get defaults() {
          return P;
        }
        static installModule(e) {
          L.prototype.__modules__ || (L.prototype.__modules__ = []);
          let t = L.prototype.__modules__;
          "function" == typeof e && 0 > t.indexOf(e) && t.push(e);
        }
        static use(e) {
          return (
            Array.isArray(e)
              ? e.forEach((e) => L.installModule(e))
              : L.installModule(e),
            L
          );
        }
      }
      Object.keys(O).forEach((e) => {
        Object.keys(O[e]).forEach((t) => {
          L.prototype[t] = O[e][t];
        });
      }),
        L.use([
          function (e) {
            let { swiper: t, on: i, emit: r } = e,
              n = (0, l.a)(),
              s = null,
              a = null,
              o = () => {
                t &&
                  !t.destroyed &&
                  t.initialized &&
                  (r("beforeResize"), r("resize"));
              },
              d = () => {
                t &&
                  !t.destroyed &&
                  t.initialized &&
                  (s = new ResizeObserver((e) => {
                    a = n.requestAnimationFrame(() => {
                      let { width: i, height: r } = t,
                        n = i,
                        s = r;
                      e.forEach((e) => {
                        let {
                          contentBoxSize: i,
                          contentRect: r,
                          target: a,
                        } = e;
                        (a && a !== t.el) ||
                          ((n = r ? r.width : (i[0] || i).inlineSize),
                          (s = r ? r.height : (i[0] || i).blockSize));
                      }),
                        (n !== i || s !== r) && o();
                    });
                  })).observe(t.el);
              },
              c = () => {
                a && n.cancelAnimationFrame(a),
                  s && s.unobserve && t.el && (s.unobserve(t.el), (s = null));
              },
              u = () => {
                t && !t.destroyed && t.initialized && r("orientationchange");
              };
            i("init", () => {
              if (t.params.resizeObserver && void 0 !== n.ResizeObserver) {
                d();
                return;
              }
              n.addEventListener("resize", o),
                n.addEventListener("orientationchange", u);
            }),
              i("destroy", () => {
                c(),
                  n.removeEventListener("resize", o),
                  n.removeEventListener("orientationchange", u);
              });
          },
          function (e) {
            let { swiper: t, extendParams: i, on: r, emit: n } = e,
              s = [],
              a = (0, l.a)(),
              d = function (e, i) {
                void 0 === i && (i = {});
                let r = new (a.MutationObserver || a.WebkitMutationObserver)(
                  (e) => {
                    if (t.__preventObserver__) return;
                    if (1 === e.length) {
                      n("observerUpdate", e[0]);
                      return;
                    }
                    let i = function () {
                      n("observerUpdate", e[0]);
                    };
                    a.requestAnimationFrame
                      ? a.requestAnimationFrame(i)
                      : a.setTimeout(i, 0);
                  }
                );
                r.observe(e, {
                  attributes: void 0 === i.attributes || i.attributes,
                  childList:
                    t.isElement || (void 0 === i.childList || i).childList,
                  characterData: void 0 === i.characterData || i.characterData,
                }),
                  s.push(r);
              };
            i({ observer: !1, observeParents: !1, observeSlideChildren: !1 }),
              r("init", () => {
                if (t.params.observer) {
                  if (t.params.observeParents) {
                    let e = (0, o.a)(t.hostEl);
                    for (let t = 0; t < e.length; t += 1) d(e[t]);
                  }
                  d(t.hostEl, { childList: t.params.observeSlideChildren }),
                    d(t.wrapperEl, { attributes: !1 });
                }
              }),
              r("destroy", () => {
                s.forEach((e) => {
                  e.disconnect();
                }),
                  s.splice(0, s.length);
              });
          },
        ]);
      let I = [
        "eventsPrefix",
        "injectStyles",
        "injectStylesUrls",
        "modules",
        "init",
        "_direction",
        "oneWayMovement",
        "swiperElementNodeName",
        "touchEventsTarget",
        "initialSlide",
        "_speed",
        "cssMode",
        "updateOnWindowResize",
        "resizeObserver",
        "nested",
        "focusableElements",
        "_enabled",
        "_width",
        "_height",
        "preventInteractionOnTransition",
        "userAgent",
        "url",
        "_edgeSwipeDetection",
        "_edgeSwipeThreshold",
        "_freeMode",
        "_autoHeight",
        "setWrapperSize",
        "virtualTranslate",
        "_effect",
        "breakpoints",
        "breakpointsBase",
        "_spaceBetween",
        "_slidesPerView",
        "maxBackfaceHiddenSlides",
        "_grid",
        "_slidesPerGroup",
        "_slidesPerGroupSkip",
        "_slidesPerGroupAuto",
        "_centeredSlides",
        "_centeredSlidesBounds",
        "_slidesOffsetBefore",
        "_slidesOffsetAfter",
        "normalizeSlideIndex",
        "_centerInsufficientSlides",
        "_watchOverflow",
        "roundLengths",
        "touchRatio",
        "touchAngle",
        "simulateTouch",
        "_shortSwipes",
        "_longSwipes",
        "longSwipesRatio",
        "longSwipesMs",
        "_followFinger",
        "allowTouchMove",
        "_threshold",
        "touchMoveStopPropagation",
        "touchStartPreventDefault",
        "touchStartForcePreventDefault",
        "touchReleaseOnEdges",
        "uniqueNavElements",
        "_resistance",
        "_resistanceRatio",
        "_watchSlidesProgress",
        "_grabCursor",
        "preventClicks",
        "preventClicksPropagation",
        "_slideToClickedSlide",
        "_loop",
        "loopAdditionalSlides",
        "loopAddBlankSlides",
        "loopPreventsSliding",
        "_rewind",
        "_allowSlidePrev",
        "_allowSlideNext",
        "_swipeHandler",
        "_noSwiping",
        "noSwipingClass",
        "noSwipingSelector",
        "passiveListeners",
        "containerModifierClass",
        "slideClass",
        "slideActiveClass",
        "slideVisibleClass",
        "slideFullyVisibleClass",
        "slideNextClass",
        "slidePrevClass",
        "slideBlankClass",
        "wrapperClass",
        "lazyPreloaderClass",
        "lazyPreloadPrevNext",
        "runCallbacksOnInit",
        "observer",
        "observeParents",
        "observeSlideChildren",
        "a11y",
        "_autoplay",
        "_controller",
        "coverflowEffect",
        "cubeEffect",
        "fadeEffect",
        "flipEffect",
        "creativeEffect",
        "cardsEffect",
        "hashNavigation",
        "history",
        "keyboard",
        "mousewheel",
        "_navigation",
        "_pagination",
        "parallax",
        "_scrollbar",
        "_thumbs",
        "virtual",
        "zoom",
        "control",
      ];
      function A(e) {
        return (
          "object" == typeof e &&
          null !== e &&
          e.constructor &&
          "Object" === Object.prototype.toString.call(e).slice(8, -1) &&
          !e.__swiper__
        );
      }
      function z(e, t) {
        let i = ["__proto__", "constructor", "prototype"];
        Object.keys(t)
          .filter((e) => 0 > i.indexOf(e))
          .forEach((i) => {
            void 0 === e[i]
              ? (e[i] = t[i])
              : A(t[i]) && A(e[i]) && Object.keys(t[i]).length > 0
              ? t[i].__swiper__
                ? (e[i] = t[i])
                : z(e[i], t[i])
              : (e[i] = t[i]);
          });
      }
      function N(e) {
        return (
          void 0 === e && (e = {}),
          e.navigation &&
            void 0 === e.navigation.nextEl &&
            void 0 === e.navigation.prevEl
        );
      }
      function R(e) {
        return (
          void 0 === e && (e = {}), e.pagination && void 0 === e.pagination.el
        );
      }
      function D(e) {
        return (
          void 0 === e && (e = {}), e.scrollbar && void 0 === e.scrollbar.el
        );
      }
      function $(e) {
        void 0 === e && (e = "");
        let t = e
            .split(" ")
            .map((e) => e.trim())
            .filter((e) => !!e),
          i = [];
        return (
          t.forEach((e) => {
            0 > i.indexOf(e) && i.push(e);
          }),
          i.join(" ")
        );
      }
      let j = (e) => {
        e &&
          !e.destroyed &&
          e.params.virtual &&
          (!e.params.virtual || e.params.virtual.enabled) &&
          (e.updateSlides(),
          e.updateProgress(),
          e.updateSlidesClasses(),
          e.parallax &&
            e.params.parallax &&
            e.params.parallax.enabled &&
            e.parallax.setTranslate());
      };
      function B() {
        return (B = Object.assign
          ? Object.assign.bind()
          : function (e) {
              for (var t = 1; t < arguments.length; t++) {
                var i = arguments[t];
                for (var r in i)
                  Object.prototype.hasOwnProperty.call(i, r) && (e[r] = i[r]);
              }
              return e;
            }).apply(this, arguments);
      }
      function F(e) {
        return (
          e.type &&
          e.type.displayName &&
          e.type.displayName.includes("SwiperSlide")
        );
      }
      function H(e, t) {
        return "undefined" == typeof window
          ? (0, a.useEffect)(e, t)
          : (0, a.useLayoutEffect)(e, t);
      }
      let W = (0, a.createContext)(null),
        V = (0, a.createContext)(null),
        G = (0, a.forwardRef)(function (e, t) {
          var i;
          let {
              className: r,
              tag: n = "div",
              wrapperTag: s = "div",
              children: l,
              onSwiper: o,
              ...d
            } = void 0 === e ? {} : e,
            c = !1,
            [u, h] = (0, a.useState)("swiper"),
            [p, f] = (0, a.useState)(null),
            [m, g] = (0, a.useState)(!1),
            v = (0, a.useRef)(!1),
            b = (0, a.useRef)(null),
            w = (0, a.useRef)(null),
            y = (0, a.useRef)(null),
            x = (0, a.useRef)(null),
            S = (0, a.useRef)(null),
            E = (0, a.useRef)(null),
            T = (0, a.useRef)(null),
            M = (0, a.useRef)(null),
            {
              params: C,
              passedParams: k,
              rest: O,
              events: _,
            } = (function (e, t) {
              void 0 === e && (e = {}), void 0 === t && (t = !0);
              let i = { on: {} },
                r = {},
                n = {};
              z(i, P), (i._emitClasses = !0), (i.init = !1);
              let s = {},
                a = I.map((e) => e.replace(/_/, ""));
              return (
                Object.keys(Object.assign({}, e)).forEach((l) => {
                  void 0 !== e[l] &&
                    (a.indexOf(l) >= 0
                      ? A(e[l])
                        ? ((i[l] = {}),
                          (n[l] = {}),
                          z(i[l], e[l]),
                          z(n[l], e[l]))
                        : ((i[l] = e[l]), (n[l] = e[l]))
                      : 0 === l.search(/on[A-Z]/) && "function" == typeof e[l]
                      ? t
                        ? (r[`${l[2].toLowerCase()}${l.substr(3)}`] = e[l])
                        : (i.on[`${l[2].toLowerCase()}${l.substr(3)}`] = e[l])
                      : (s[l] = e[l]));
                }),
                ["navigation", "pagination", "scrollbar"].forEach((e) => {
                  !0 === i[e] && (i[e] = {}), !1 === i[e] && delete i[e];
                }),
                { params: i, passedParams: n, rest: s, events: r }
              );
            })(d),
            { slides: W, slots: G } = (function (e) {
              let t = [],
                i = {
                  "container-start": [],
                  "container-end": [],
                  "wrapper-start": [],
                  "wrapper-end": [],
                };
              return (
                a.Children.toArray(e).forEach((e) => {
                  if (F(e)) t.push(e);
                  else if (e.props && e.props.slot && i[e.props.slot])
                    i[e.props.slot].push(e);
                  else if (e.props && e.props.children) {
                    let r = (function e(t) {
                      let i = [];
                      return (
                        a.Children.toArray(t).forEach((t) => {
                          F(t)
                            ? i.push(t)
                            : t.props &&
                              t.props.children &&
                              e(t.props.children).forEach((e) => i.push(e));
                        }),
                        i
                      );
                    })(e.props.children);
                    r.length > 0
                      ? r.forEach((e) => t.push(e))
                      : i["container-end"].push(e);
                  } else i["container-end"].push(e);
                }),
                { slides: t, slots: i }
              );
            })(l),
            q = () => {
              g(!m);
            };
          Object.assign(C.on, {
            _containerClasses(e, t) {
              h(t);
            },
          });
          let Y = () => {
            Object.assign(C.on, _), (c = !0);
            let e = { ...C };
            if (
              (delete e.wrapperClass,
              (w.current = new L(e)),
              w.current.virtual && w.current.params.virtual.enabled)
            ) {
              w.current.virtual.slides = W;
              let e = {
                cache: !1,
                slides: W,
                renderExternal: f,
                renderExternalUpdate: !1,
              };
              z(w.current.params.virtual, e),
                z(w.current.originalParams.virtual, e);
            }
          };
          b.current || Y(), w.current && w.current.on("_beforeBreakpoint", q);
          let X = () => {
              !c &&
                _ &&
                w.current &&
                Object.keys(_).forEach((e) => {
                  w.current.on(e, _[e]);
                });
            },
            U = () => {
              _ &&
                w.current &&
                Object.keys(_).forEach((e) => {
                  w.current.off(e, _[e]);
                });
            };
          return (
            (0, a.useEffect)(() => () => {
              w.current && w.current.off("_beforeBreakpoint", q);
            }),
            (0, a.useEffect)(() => {
              !v.current &&
                w.current &&
                (w.current.emitSlidesClasses(), (v.current = !0));
            }),
            H(() => {
              if ((t && (t.current = b.current), b.current))
                return (
                  w.current.destroyed && Y(),
                  (function (e, t) {
                    let {
                      el: i,
                      nextEl: r,
                      prevEl: n,
                      paginationEl: s,
                      scrollbarEl: a,
                      swiper: l,
                    } = e;
                    N(t) &&
                      r &&
                      n &&
                      ((l.params.navigation.nextEl = r),
                      (l.originalParams.navigation.nextEl = r),
                      (l.params.navigation.prevEl = n),
                      (l.originalParams.navigation.prevEl = n)),
                      R(t) &&
                        s &&
                        ((l.params.pagination.el = s),
                        (l.originalParams.pagination.el = s)),
                      D(t) &&
                        a &&
                        ((l.params.scrollbar.el = a),
                        (l.originalParams.scrollbar.el = a)),
                      l.init(i);
                  })(
                    {
                      el: b.current,
                      nextEl: S.current,
                      prevEl: E.current,
                      paginationEl: T.current,
                      scrollbarEl: M.current,
                      swiper: w.current,
                    },
                    C
                  ),
                  o && !w.current.destroyed && o(w.current),
                  () => {
                    w.current &&
                      !w.current.destroyed &&
                      w.current.destroy(!0, !1);
                  }
                );
            }, []),
            H(() => {
              X();
              let e = (function (e, t, i, r, n) {
                let s = [];
                if (!t) return s;
                let a = (e) => {
                  0 > s.indexOf(e) && s.push(e);
                };
                if (i && r) {
                  let e = r.map(n),
                    t = i.map(n);
                  e.join("") !== t.join("") && a("children"),
                    r.length !== i.length && a("children");
                }
                return (
                  I.filter((e) => "_" === e[0])
                    .map((e) => e.replace(/_/, ""))
                    .forEach((i) => {
                      if (i in e && i in t) {
                        if (A(e[i]) && A(t[i])) {
                          let r = Object.keys(e[i]),
                            n = Object.keys(t[i]);
                          r.length !== n.length
                            ? a(i)
                            : (r.forEach((r) => {
                                e[i][r] !== t[i][r] && a(i);
                              }),
                              n.forEach((r) => {
                                e[i][r] !== t[i][r] && a(i);
                              }));
                        } else e[i] !== t[i] && a(i);
                      }
                    }),
                  s
                );
              })(k, y.current, W, x.current, (e) => e.key);
              return (
                (y.current = k),
                (x.current = W),
                e.length &&
                  w.current &&
                  !w.current.destroyed &&
                  (function (e) {
                    let t,
                      i,
                      r,
                      n,
                      s,
                      a,
                      l,
                      o,
                      {
                        swiper: d,
                        slides: c,
                        passedParams: u,
                        changedParams: h,
                        nextEl: p,
                        prevEl: f,
                        scrollbarEl: m,
                        paginationEl: g,
                      } = e,
                      v = h.filter(
                        (e) =>
                          "children" !== e &&
                          "direction" !== e &&
                          "wrapperClass" !== e
                      ),
                      {
                        params: b,
                        pagination: w,
                        navigation: y,
                        scrollbar: x,
                        virtual: S,
                        thumbs: E,
                      } = d;
                    h.includes("thumbs") &&
                      u.thumbs &&
                      u.thumbs.swiper &&
                      !u.thumbs.swiper.destroyed &&
                      b.thumbs &&
                      (!b.thumbs.swiper || b.thumbs.swiper.destroyed) &&
                      (t = !0),
                      h.includes("controller") &&
                        u.controller &&
                        u.controller.control &&
                        b.controller &&
                        !b.controller.control &&
                        (i = !0),
                      h.includes("pagination") &&
                        u.pagination &&
                        (u.pagination.el || g) &&
                        (b.pagination || !1 === b.pagination) &&
                        w &&
                        !w.el &&
                        (r = !0),
                      h.includes("scrollbar") &&
                        u.scrollbar &&
                        (u.scrollbar.el || m) &&
                        (b.scrollbar || !1 === b.scrollbar) &&
                        x &&
                        !x.el &&
                        (n = !0),
                      h.includes("navigation") &&
                        u.navigation &&
                        (u.navigation.prevEl || f) &&
                        (u.navigation.nextEl || p) &&
                        (b.navigation || !1 === b.navigation) &&
                        y &&
                        !y.prevEl &&
                        !y.nextEl &&
                        (s = !0);
                    let T = (e) => {
                      d[e] &&
                        (d[e].destroy(),
                        "navigation" === e
                          ? (d.isElement &&
                              (d[e].prevEl.remove(), d[e].nextEl.remove()),
                            (b[e].prevEl = void 0),
                            (b[e].nextEl = void 0),
                            (d[e].prevEl = void 0),
                            (d[e].nextEl = void 0))
                          : (d.isElement && d[e].el.remove(),
                            (b[e].el = void 0),
                            (d[e].el = void 0)));
                    };
                    h.includes("loop") &&
                      d.isElement &&
                      (b.loop && !u.loop
                        ? (a = !0)
                        : !b.loop && u.loop
                        ? (l = !0)
                        : (o = !0)),
                      v.forEach((e) => {
                        if (A(b[e]) && A(u[e]))
                          Object.assign(b[e], u[e]),
                            ("navigation" === e ||
                              "pagination" === e ||
                              "scrollbar" === e) &&
                              "enabled" in u[e] &&
                              !u[e].enabled &&
                              T(e);
                        else {
                          let t = u[e];
                          (!0 === t || !1 === t) &&
                          ("navigation" === e ||
                            "pagination" === e ||
                            "scrollbar" === e)
                            ? !1 === t && T(e)
                            : (b[e] = u[e]);
                        }
                      }),
                      v.includes("controller") &&
                        !i &&
                        d.controller &&
                        d.controller.control &&
                        b.controller &&
                        b.controller.control &&
                        (d.controller.control = b.controller.control),
                      h.includes("children") && c && S && b.virtual.enabled
                        ? ((S.slides = c), S.update(!0))
                        : h.includes("virtual") &&
                          S &&
                          b.virtual.enabled &&
                          (c && (S.slides = c), S.update(!0)),
                      h.includes("children") && c && b.loop && (o = !0),
                      t && E.init() && E.update(!0),
                      i && (d.controller.control = b.controller.control),
                      r &&
                        (d.isElement &&
                          (!g || "string" == typeof g) &&
                          ((g = document.createElement("div")).classList.add(
                            "swiper-pagination"
                          ),
                          g.part.add("pagination"),
                          d.el.appendChild(g)),
                        g && (b.pagination.el = g),
                        w.init(),
                        w.render(),
                        w.update()),
                      n &&
                        (d.isElement &&
                          (!m || "string" == typeof m) &&
                          ((m = document.createElement("div")).classList.add(
                            "swiper-scrollbar"
                          ),
                          m.part.add("scrollbar"),
                          d.el.appendChild(m)),
                        m && (b.scrollbar.el = m),
                        x.init(),
                        x.updateSize(),
                        x.setTranslate()),
                      s &&
                        (d.isElement &&
                          ((p && "string" != typeof p) ||
                            ((p = document.createElement("div")).classList.add(
                              "swiper-button-next"
                            ),
                            (p.innerHTML = d.hostEl.constructor.nextButtonSvg),
                            p.part.add("button-next"),
                            d.el.appendChild(p)),
                          (f && "string" != typeof f) ||
                            ((f = document.createElement("div")).classList.add(
                              "swiper-button-prev"
                            ),
                            (f.innerHTML = d.hostEl.constructor.prevButtonSvg),
                            f.part.add("button-prev"),
                            d.el.appendChild(f))),
                        p && (b.navigation.nextEl = p),
                        f && (b.navigation.prevEl = f),
                        y.init(),
                        y.update()),
                      h.includes("allowSlideNext") &&
                        (d.allowSlideNext = u.allowSlideNext),
                      h.includes("allowSlidePrev") &&
                        (d.allowSlidePrev = u.allowSlidePrev),
                      h.includes("direction") &&
                        d.changeDirection(u.direction, !1),
                      (a || o) && d.loopDestroy(),
                      (l || o) && d.loopCreate(),
                      d.update();
                  })({
                    swiper: w.current,
                    slides: W,
                    passedParams: k,
                    changedParams: e,
                    nextEl: S.current,
                    prevEl: E.current,
                    scrollbarEl: M.current,
                    paginationEl: T.current,
                  }),
                () => {
                  U();
                }
              );
            }),
            H(() => {
              j(w.current);
            }, [p]),
            a.createElement(
              n,
              B({ ref: b, className: $(`${u}${r ? ` ${r}` : ""}`) }, O),
              a.createElement(
                V.Provider,
                { value: w.current },
                G["container-start"],
                a.createElement(
                  s,
                  {
                    className: (void 0 === (i = C.wrapperClass) && (i = ""), i)
                      ? i.includes("swiper-wrapper")
                        ? i
                        : `swiper-wrapper ${i}`
                      : "swiper-wrapper",
                  },
                  G["wrapper-start"],
                  C.virtual
                    ? (function (e, t, i) {
                        if (!i) return null;
                        let r = (e) => {
                            let i = e;
                            return (
                              e < 0
                                ? (i = t.length + e)
                                : i >= t.length && (i -= t.length),
                              i
                            );
                          },
                          n = e.isHorizontal()
                            ? {
                                [e.rtlTranslate
                                  ? "right"
                                  : "left"]: `${i.offset}px`,
                              }
                            : { top: `${i.offset}px` },
                          { from: s, to: l } = i,
                          o = e.params.loop ? -t.length : 0,
                          d = e.params.loop ? 2 * t.length : t.length,
                          c = [];
                        for (let e = o; e < d; e += 1)
                          e >= s && e <= l && c.push(t[r(e)]);
                        return c.map((t, i) =>
                          a.cloneElement(t, {
                            swiper: e,
                            style: n,
                            key: t.props.virtualIndex || t.key || `slide-${i}`,
                          })
                        );
                      })(w.current, W, p)
                    : W.map((e, t) =>
                        a.cloneElement(e, {
                          swiper: w.current,
                          swiperSlideIndex: t,
                        })
                      ),
                  G["wrapper-end"]
                ),
                N(C) &&
                  a.createElement(
                    a.Fragment,
                    null,
                    a.createElement("div", {
                      ref: E,
                      className: "swiper-button-prev",
                    }),
                    a.createElement("div", {
                      ref: S,
                      className: "swiper-button-next",
                    })
                  ),
                D(C) &&
                  a.createElement("div", {
                    ref: M,
                    className: "swiper-scrollbar",
                  }),
                R(C) &&
                  a.createElement("div", {
                    ref: T,
                    className: "swiper-pagination",
                  }),
                G["container-end"]
              )
            )
          );
        });
      G.displayName = "Swiper";
      let q = (0, a.forwardRef)(function (e, t) {
        let {
            tag: i = "div",
            children: r,
            className: n = "",
            swiper: s,
            zoom: l,
            lazy: o,
            virtualIndex: d,
            swiperSlideIndex: c,
            ...u
          } = void 0 === e ? {} : e,
          h = (0, a.useRef)(null),
          [p, f] = (0, a.useState)("swiper-slide"),
          [m, g] = (0, a.useState)(!1);
        function v(e, t, i) {
          t === h.current && f(i);
        }
        H(() => {
          if (
            (void 0 !== c && (h.current.swiperSlideIndex = c),
            t && (t.current = h.current),
            h.current && s)
          ) {
            if (s.destroyed) {
              "swiper-slide" !== p && f("swiper-slide");
              return;
            }
            return (
              s.on("_slideClass", v),
              () => {
                s && s.off("_slideClass", v);
              }
            );
          }
        }),
          H(() => {
            s && h.current && !s.destroyed && f(s.getSlideClasses(h.current));
          }, [s]);
        let b = {
            isActive: p.indexOf("swiper-slide-active") >= 0,
            isVisible: p.indexOf("swiper-slide-visible") >= 0,
            isPrev: p.indexOf("swiper-slide-prev") >= 0,
            isNext: p.indexOf("swiper-slide-next") >= 0,
          },
          w = () => ("function" == typeof r ? r(b) : r);
        return a.createElement(
          i,
          B(
            {
              ref: h,
              className: $(`${p}${n ? ` ${n}` : ""}`),
              "data-swiper-slide-index": d,
              onLoad: () => {
                g(!0);
              },
            },
            u
          ),
          l &&
            a.createElement(
              W.Provider,
              { value: b },
              a.createElement(
                "div",
                {
                  className: "swiper-zoom-container",
                  "data-swiper-zoom": "number" == typeof l ? l : void 0,
                },
                w(),
                o &&
                  !m &&
                  a.createElement("div", { className: "swiper-lazy-preloader" })
              )
            ),
          !l &&
            a.createElement(
              W.Provider,
              { value: b },
              w(),
              o &&
                !m &&
                a.createElement("div", { className: "swiper-lazy-preloader" })
            )
        );
      });
      q.displayName = "SwiperSlide";
    },
    1993: function (e, t, i) {
      "use strict";
      i.d(t, {
        U: function () {
          return o;
        },
      });
      var r = i(7294);
      let n = (e) => {
          let t;
          let i = new Set(),
            r = (e, r) => {
              let n = "function" == typeof e ? e(t) : e;
              if (!Object.is(n, t)) {
                let e = t;
                (t = (null != r ? r : "object" != typeof n || null === n)
                  ? n
                  : Object.assign({}, t, n)),
                  i.forEach((i) => i(t, e));
              }
            },
            n = () => t,
            s = {
              setState: r,
              getState: n,
              getInitialState: () => a,
              subscribe: (e) => (i.add(e), () => i.delete(e)),
            },
            a = (t = e(r, n, s));
          return s;
        },
        s = (e) => (e ? n(e) : n),
        a = (e) => e,
        l = (e) => {
          let t = s(e),
            i = (e) =>
              (function (e, t = a) {
                let i = r.useSyncExternalStore(
                  e.subscribe,
                  () => t(e.getState()),
                  () => t(e.getInitialState())
                );
                return r.useDebugValue(i), i;
              })(t, e);
          return Object.assign(i, t), i;
        },
        o = (e) => (e ? l(e) : l);
    },
  },
]);
