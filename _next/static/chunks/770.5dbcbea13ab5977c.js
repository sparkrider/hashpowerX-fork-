"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [770],
  {
    8988: function (e, t) {
      t.E = function (e, t) {
        return e
          .split(",")
          .map(function (e) {
            var t = (e = e.trim()).match(r),
              a = t[1],
              o = t[2],
              i = t[3] || "",
              l = {};
            return (
              (l.inverse = !!a && "not" === a.toLowerCase()),
              (l.type = o ? o.toLowerCase() : "all"),
              (i = i.match(/\([^\)]+\)/g) || []),
              (l.expressions = i.map(function (e) {
                var t = e.match(n),
                  r = t[1].toLowerCase().match(s);
                return { modifier: r[1], feature: r[2], value: t[2] };
              })),
              l
            );
          })
          .some(function (e) {
            var r = e.inverse,
              n = "all" === e.type || t.type === e.type;
            if ((n && r) || !(n || r)) return !1;
            var s = e.expressions.every(function (e) {
              var r = e.feature,
                n = e.modifier,
                s = e.value,
                a = t[r];
              if (!a) return !1;
              switch (r) {
                case "orientation":
                case "scan":
                  return a.toLowerCase() === s.toLowerCase();
                case "width":
                case "height":
                case "device-width":
                case "device-height":
                  (s = c(s)), (a = c(a));
                  break;
                case "resolution":
                  (s = l(s)), (a = l(a));
                  break;
                case "aspect-ratio":
                case "device-aspect-ratio":
                case "device-pixel-ratio":
                  (s = i(s)), (a = i(a));
                  break;
                case "grid":
                case "color":
                case "color-index":
                case "monochrome":
                  (s = parseInt(s, 10) || 1), (a = parseInt(a, 10) || 0);
              }
              switch (n) {
                case "min":
                  return a >= s;
                case "max":
                  return a <= s;
                default:
                  return a === s;
              }
            });
            return (s && !r) || (!s && r);
          });
      };
      var r = /(?:(only|not)?\s*([^\s\(\)]+)(?:\s*and)?\s*)?(.+)?/i,
        n = /\(\s*([^\s\:\)]+)\s*(?:\:\s*([^\s\)]+))?\s*\)/,
        s = /^(?:(min|max)-)?(.+)/,
        a = /(em|rem|px|cm|mm|in|pt|pc)?$/,
        o = /(dpi|dpcm|dppx)?$/;
      function i(e) {
        var t,
          r = Number(e);
        return r || (r = (t = e.match(/^(\d+)\s*\/\s*(\d+)$/))[1] / t[2]), r;
      }
      function l(e) {
        var t = parseFloat(e);
        switch (String(e).match(o)[1]) {
          case "dpcm":
            return t / 2.54;
          case "dppx":
            return 96 * t;
          default:
            return t;
        }
      }
      function c(e) {
        var t = parseFloat(e);
        switch (String(e).match(a)[1]) {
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
    9180: function (e, t, r) {
      var n = r(8988).E,
        s = "undefined" != typeof window ? window.matchMedia : null;
      function a(e, t, r) {
        var a,
          o = this;
        function i(e) {
          (o.matches = e.matches), (o.media = e.media);
        }
        s && !r && (a = s.call(window, e)),
          a
            ? ((this.matches = a.matches),
              (this.media = a.media),
              a.addListener(i))
            : ((this.matches = n(e, t)), (this.media = e)),
          (this.addListener = function (e) {
            a && a.addListener(e);
          }),
          (this.removeListener = function (e) {
            a && a.removeListener(e);
          }),
          (this.dispose = function () {
            a && a.removeListener(i);
          });
      }
      e.exports = function (e, t, r) {
        return new a(e, t, r);
      };
    },
    4482: function (e, t, r) {
      r.d(t, {
        H: function () {
          return o;
        },
      });
      var n = r(5893),
        s = r(512),
        a = r(7294);
      let o = (0, a.forwardRef)((e, t) => {
        let {
            className: r,
            variant: o = "primary",
            contrast: i = "low",
            ...l
          } = e,
          c = (0, a.useMemo)(() => {
            let e =
              "high" === i
                ? "hover:text-black hover:before:bg-lime"
                : "hover:text-lime";
            return (0, s.Z)(
              "text-nowrap rounded-full h-fit py-3 px-5 font-circular shadow-md transition duration-200 hover:opacity-80 active:opacity-50 flex items-center justify-center gap-2 font-jam text-white tracking-wider",
              {
                primary:
                  "bg-gradient-30 bg-[#232323] text-white disabled:bg-none disabled:bg-[#BCC3CC] disabled:text-[#7E838C]",
                secondary:
                  "relative group bg-lime-gradient overflow-hidden\n          before:absolute before:inset-0 before:m-[2px] \n          before:bg-black\n          before:rounded-full before:-z-10 z-[1]\n          disabled:bg-none disabled:before:m-[1.5px] disabled:before:bg-none disabled:border-[1px] disabled:border-[#161810] disabled:before:bg-[#010000] disabled:text-[#333333] ".concat(
                    e
                  ),
              }[o]
            );
          }, [o, i]);
        return (0, n.jsx)("button", {
          ref: t,
          ...l,
          className: (0, s.Z)(c, r),
        });
      });
      o.displayName = "HashpowerButton";
    },
    8770: function (e, t, r) {
      r.r(t),
        r.d(t, {
          default: function () {
            return w;
          },
        });
      var n = r(5893),
        s = r(7294),
        a = r(4482),
        o = r(3935),
        i = r(1884),
        l = r(9735),
        c = r(47),
        d = r(6261),
        u = r(1664),
        m = r.n(u),
        h = r(1163),
        f = r(5675),
        p = r.n(f),
        g = r(7464);
      function x(e) {
        let t = (0, g.L)((e) => e.registerImage),
          r = (0, g.L)((e) => e.imageLoaded),
          [a, o] = (0, s.useState)(null);
        return (
          (0, s.useEffect)(() => {
            o(t());
          }, [t]),
          (0, n.jsx)(p(), {
            ...e,
            onLoadingComplete: () => {
              null !== a && r(a);
            },
          })
        );
      }
      var v = r(7548);
      let b = [
        { name: "Home", to: "home", offset: 0 },
        { name: "Blog", goTo: "/blog" },
        { name: "OUR PARTNERS", to: "our-partners", offset: -30 },
        { name: "ABOUT", to: "about", offset: -80 },
        { name: "WHY HASHPOWER AI", to: "why-hashpower", offset: -50 },
        { name: "HOW IT WORKS", to: "how-it-works", offset: -100 },
        { name: "Product Highlight", to: "our-edge", offset: -80 },
      ];
      function w(e) {
        let {} = e,
          [t, r] = (0, s.useState)(!1),
          [u, f] = (0, s.useState)(!1),
          p = (0, s.useRef)(null),
          g = (0, s.useRef)([]),
          w = (0, c.ac)({ query: "(max-width: 768px)" }),
          j = (0, h.useRouter)(),
          y = "/" === j.pathname;
        (0, s.useEffect)(() => {
          t && p.current
            ? (i.p8.set(p.current, { opacity: 0, y: "-100vh" }),
              i.p8.to(p.current, {
                display: "block",
                opacity: 1,
                y: 0,
                duration: 0.3,
              }),
              i.p8.fromTo(
                g.current,
                { opacity: 0 },
                { opacity: 1, stagger: 0.1, duration: 0.3 }
              ))
            : !t &&
              p.current &&
              i.p8.to(p.current, {
                y: "100vh",
                duration: 0.5,
                onComplete: () => {
                  i.p8.set(p.current, { display: "none" });
                },
              });
        }, [t]);
        let N = (e) => {
            y ||
              (sessionStorage.setItem("scrollToSection", e),
              j.push("/"),
              r(!1));
          },
          C = (0, n.jsx)("div", {
            className: "".concat(l.baiJamjuree.variable),
            children: (0, n.jsx)("div", {
              ref: p,
              className:
                "fixed left-0 top-0 z-[100] flex h-screen w-screen flex-col items-center justify-center bg-menuBgM bg-cover bg-center bg-no-repeat font-jam opacity-0 md:bg-menuBg",
              children: w
                ? (0, n.jsxs)("div", {
                    className: "flex flex-col gap-[5vh] px-10 py-5 md:hidden",
                    children: [
                      (0, n.jsxs)("div", {
                        className: "flex items-center justify-between",
                        children: [
                          (0, n.jsx)(d.rU, {
                            to: "home",
                            smooth: !0,
                            onClick: () => r(!1),
                            children: (0, n.jsx)(x, {
                              src: "/assets/img/logo.png",
                              alt: "Logo for HashPower AI",
                              width: 110,
                              height: 64,
                            }),
                          }),
                          (0, n.jsx)(x, {
                            onClick: () => r(!1),
                            src: "/assets/img/button_close.svg",
                            width: 35,
                            height: 35,
                            alt: "button_close.svg",
                            className: "h-[32px] w-[32px] cursor-pointer",
                          }),
                        ],
                      }),
                      (0, n.jsxs)("div", {
                        className: "flex flex-col gap-[5vh]",
                        children: [
                          b.map((e, t) =>
                            e.goTo
                              ? (0, n.jsx)(
                                  m(),
                                  {
                                    href: e.goTo,
                                    onClick: () => r(!1),
                                    children: (0, n.jsx)("div", {
                                      ref: (e) => {
                                        e && (g.current[t] = e);
                                      },
                                      className:
                                        "cursor-pointer text-[3.2vh] font-light uppercase text-gray transition-all hover:text-lime",
                                      children: e.name,
                                    }),
                                  },
                                  t
                                )
                              : y
                              ? (0, n.jsx)(
                                  d.rU,
                                  {
                                    to: e.to || "",
                                    offset: e.offset || -50,
                                    smooth: !0,
                                    onClick: () => r(!1),
                                    children: (0, n.jsx)("div", {
                                      ref: (e) => {
                                        e && (g.current[t] = e);
                                      },
                                      className:
                                        "cursor-pointer text-[3.2vh] font-light uppercase text-gray transition-all hover:text-lime",
                                      children: e.name,
                                    }),
                                  },
                                  t
                                )
                              : (0, n.jsx)(
                                  "div",
                                  {
                                    onClick: () => N(e.to || ""),
                                    className:
                                      "cursor-pointer text-[3.2vh] font-light uppercase text-gray transition-all hover:text-lime",
                                    ref: (e) => {
                                      e && (g.current[t] = e);
                                    },
                                    children: e.name,
                                  },
                                  t
                                )
                          ),
                          (0, n.jsx)(m(), {
                            href: v.P.dapp,
                            className: "w-fit",
                            children: (0, n.jsx)(a.H, {
                              variant: "secondary",
                              className: "w-fit",
                              contrast: "high",
                              children: (0, n.jsxs)("div", {
                                className:
                                  "flex items-center gap-[1vw] px-2 py-1",
                                children: [
                                  
                                  
                                ],
                              }),
                            }),
                          }),
                        ],
                      }),
                    ],
                  })
                : (0, n.jsxs)("div", {
                    className:
                      "relative hidden h-full w-full md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
                    children: [
                      (0, n.jsx)("div", {
                        className:
                          "flex justify-center border-r-[1px] border-darkLime",
                        children: (0, n.jsx)("div", {
                          className: "my-[10vh]",
                          children: (0, n.jsx)(x, {
                            src: "/assets/img/logo.png",
                            alt: "Logo for HashPower AI",
                            width: 300,
                            height: 90,
                            className: "h-auto md:w-[12vw]",
                          }),
                        }),
                      }),
                      (0, n.jsx)("div", {
                        className: "border-r-[1px] border-darkLime px-[1.5vw]",
                        children: (0, n.jsxs)("div", {
                          className: "my-[10vh] flex flex-col gap-[5.2vh]",
                          children: [
                            b.map((e, t) =>
                              e.goTo
                                ? (0, n.jsx)(
                                    m(),
                                    {
                                      href: e.goTo,
                                      onClick: () => r(!1),
                                      children: (0, n.jsx)("div", {
                                        ref: (e) => {
                                          e && (g.current[t] = e);
                                        },
                                        className:
                                          "cursor-pointer text-[3.2vh] font-light uppercase text-gray transition-all hover:text-lime",
                                        children: e.name,
                                      }),
                                    },
                                    t
                                  )
                                : y
                                ? (0, n.jsx)(
                                    d.rU,
                                    {
                                      to: e.to || "",
                                      offset: e.offset,
                                      smooth: !0,
                                      onClick: () => r(!1),
                                      children: (0, n.jsx)("div", {
                                        ref: (e) => {
                                          e && (g.current[t] = e);
                                        },
                                        className:
                                          "cursor-pointer text-[3.2vh] font-light uppercase text-gray transition-all hover:text-lime",
                                        children: e.name,
                                      }),
                                    },
                                    t
                                  )
                                : (0, n.jsx)(
                                    "div",
                                    {
                                      onClick: () => N(e.to || ""),
                                      className:
                                        "cursor-pointer text-[3.2vh] font-light uppercase text-gray transition-all hover:text-lime",
                                      ref: (e) => {
                                        e && (g.current[t] = e);
                                      },
                                      children: e.name,
                                    },
                                    t
                                  )
                            ),

                          ],
                        }),
                      }),
                      (0, n.jsx)("div", {
                        className: "border-r-[1px] border-darkLime",
                      }),
                      (0, n.jsx)("div", {
                        className:
                          "absolute right-0 top-0 flex justify-end p-[3vw]",
                        children: (0, n.jsx)(x, {
                          onClick: () => r(!1),
                          src: "/assets/img/button_close.svg",
                          width: 100,
                          height: 100,
                          alt: "button_close.svg",
                          className: "h-[2.5vw] w-[2.5vw] cursor-pointer",
                        }),
                      }),
                    ],
                  }),
            }),
          });
        return (0, n.jsx)("div", {
          className: "pt-5 md:pt-8",
          style: {
            backgroundColor: w || !u ? "rgba(0, 0, 0, 0.3)" : "transparent",
            backdropFilter: w || !u ? "blur(8px)" : "none",
          },
          children: (0, n.jsx)("div", {
            className: "container px-5 transition-all",
            children: (0, n.jsxs)("div", {
              className:
                "flex items-center justify-between transition-all duration-300",
              style: { transform: u ? "translateY(0)" : "translateY(-22%)" },
              children: [
                (0, n.jsx)(d.rU, {
                  to: "home",
                  smooth: !0,
                  spy: !0,
                  onSetActive: () => f(!0),
                  onSetInactive: () => f(!1),
                  children: (0, n.jsx)(m(), {
                    href: "/",
                    children: (0, n.jsx)(x, {
                      src: "/assets/img/logo.png",
                      className: "h-auto w-[121px] cursor-pointer",
                      alt: "Logo for HashPower AI",
                      width: 156,
                      height: 92,
                    }),
                  }),
                }),
                (0, n.jsx)(a.H, {
                  variant: "secondary",
                  onClick: () => r(!0),
                  className:
                    "translate-x-[10%] scale-75 md:translate-x-0 md:scale-100",
                  children: (0, n.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [
                      (0, n.jsx)("span", { children: "Menu" }),
                      (0, n.jsx)(x, {
                        src: "/assets/img/hero_section/hum.png",
                        alt: "menu icon",
                        width: 56,
                        height: 16,
                      }),
                    ],
                  }),
                }),
                o.createPortal(C, document.body),
              ],
            }),
          }),
        });
      }
    },
    7464: function (e, t, r) {
      r.d(t, {
        L: function () {
          return n;
        },
      });
      let n = (0, r(1993).U)((e, t) => ({
        images: [],
        loadedCount: 0,
        allImagesLoaded: !1,
        progress: 0,
        registerImage: () => {
          let r = t(),
            n = r.images.length;
          return (
            e({
              images: [...r.images, { id: n, loaded: !1 }],
              allImagesLoaded: !1,
            }),
            n
          );
        },
        imageLoaded: (t) => {
          e((e) => {
            var r;
            let n =
                null === (r = e.images.find((e) => e.id === t)) || void 0 === r
                  ? void 0
                  : r.loaded,
              s = e.images.map((e) => (e.id === t ? { ...e, loaded: !0 } : e)),
              a = n ? e.loadedCount : e.loadedCount + 1,
              o = s.length > 0 && a === s.length,
              i = s.length;
            return {
              images: s,
              loadedCount: a,
              allImagesLoaded: o,
              progress: i > 0 ? (a / i) * 100 : 0,
            };
          });
        },
      }));
    },
    47: function (e, t, r) {
      r.d(t, {
        ac: function () {
          return R;
        },
      });
      var n = r(7294),
        s = r(9180),
        a = r.n(s),
        o = /[A-Z]/g,
        i = /^ms-/,
        l = {};
      function c(e) {
        return "-" + e.toLowerCase();
      }
      var d = function (e) {
          if (l.hasOwnProperty(e)) return l[e];
          var t = e.replace(o, c);
          return (l[e] = i.test(t) ? "-" + t : t);
        },
        u = r(5697),
        m = r.n(u);
      let h = m().oneOfType([m().string, m().number]),
        f = {
          all: m().bool,
          grid: m().bool,
          aural: m().bool,
          braille: m().bool,
          handheld: m().bool,
          print: m().bool,
          projection: m().bool,
          screen: m().bool,
          tty: m().bool,
          tv: m().bool,
          embossed: m().bool,
        },
        { type: p, ...g } = {
          orientation: m().oneOf(["portrait", "landscape"]),
          scan: m().oneOf(["progressive", "interlace"]),
          aspectRatio: m().string,
          deviceAspectRatio: m().string,
          height: h,
          deviceHeight: h,
          width: h,
          deviceWidth: h,
          color: m().bool,
          colorIndex: m().bool,
          monochrome: m().bool,
          resolution: h,
          type: Object.keys(f),
        },
        x = {
          minAspectRatio: m().string,
          maxAspectRatio: m().string,
          minDeviceAspectRatio: m().string,
          maxDeviceAspectRatio: m().string,
          minHeight: h,
          maxHeight: h,
          minDeviceHeight: h,
          maxDeviceHeight: h,
          minWidth: h,
          maxWidth: h,
          minDeviceWidth: h,
          maxDeviceWidth: h,
          minColor: m().number,
          maxColor: m().number,
          minColorIndex: m().number,
          maxColorIndex: m().number,
          minMonochrome: m().number,
          maxMonochrome: m().number,
          minResolution: h,
          maxResolution: h,
          ...g,
        };
      var v = { ...f, ...x };
      let b = (e) => `not ${e}`,
        w = (e, t) => {
          let r = d(e);
          return ("number" == typeof t && (t = `${t}px`), !0 === t)
            ? r
            : !1 === t
            ? b(r)
            : `(${r}: ${t})`;
        },
        j = (e) => e.join(" and "),
        y = (e) => {
          let t = [];
          return (
            Object.keys(v).forEach((r) => {
              let n = e[r];
              null != n && t.push(w(r, n));
            }),
            j(t)
          );
        },
        N = (0, n.createContext)(void 0),
        C = (e) => e.query || y(e),
        k = (e) => {
          if (e)
            return Object.keys(e).reduce((t, r) => ((t[d(r)] = e[r]), t), {});
        },
        L = () => {
          let e = (0, n.useRef)(!1);
          return (
            (0, n.useEffect)(() => {
              e.current = !0;
            }, []),
            e.current
          );
        },
        H = (e) => {
          let t = (0, n.useContext)(N),
            r = () => k(e) || k(t),
            [s, a] = (0, n.useState)(r);
          return (
            (0, n.useEffect)(() => {
              let e = r();
              !(function (e, t) {
                if (e === t) return !0;
                if (!e || !t) return !1;
                let r = Object.keys(e),
                  n = Object.keys(t),
                  s = r.length;
                if (n.length !== s) return !1;
                for (let n = 0; n < s; n++) {
                  let s = r[n];
                  if (
                    e[s] !== t[s] ||
                    !Object.prototype.hasOwnProperty.call(t, s)
                  )
                    return !1;
                }
                return !0;
              })(s, e) && a(e);
            }, [e, t]),
            s
          );
        },
        S = (e) => {
          let t = () => C(e),
            [r, s] = (0, n.useState)(t);
          return (
            (0, n.useEffect)(() => {
              let e = t();
              r !== e && s(e);
            }, [e]),
            r
          );
        },
        O = (e, t) => {
          let r = () => a()(e, t || {}, !!t),
            [s, o] = (0, n.useState)(r),
            i = L();
          return (
            (0, n.useEffect)(() => {
              if (i) {
                let e = r();
                return (
                  o(e),
                  () => {
                    e && e.dispose();
                  }
                );
              }
            }, [e, t]),
            s
          );
        },
        E = (e) => {
          let [t, r] = (0, n.useState)(e.matches);
          return (
            (0, n.useEffect)(() => {
              let t = (e) => {
                r(e.matches);
              };
              return (
                e.addListener(t),
                r(e.matches),
                () => {
                  e.removeListener(t);
                }
              );
            }, [e]),
            t
          );
        },
        R = (e, t, r) => {
          let s = H(t),
            a = S(e);
          if (!a) throw Error("Invalid or missing MediaQuery!");
          let o = O(a, s),
            i = E(o),
            l = L();
          return (
            (0, n.useEffect)(() => {
              l && r && r(i);
            }, [i]),
            (0, n.useEffect)(
              () => () => {
                o && o.dispose();
              },
              []
            ),
            i
          );
        };
    },
    1993: function (e, t, r) {
      r.d(t, {
        U: function () {
          return l;
        },
      });
      var n = r(7294);
      let s = (e) => {
          let t;
          let r = new Set(),
            n = (e, n) => {
              let s = "function" == typeof e ? e(t) : e;
              if (!Object.is(s, t)) {
                let e = t;
                (t = (null != n ? n : "object" != typeof s || null === s)
                  ? s
                  : Object.assign({}, t, s)),
                  r.forEach((r) => r(t, e));
              }
            },
            s = () => t,
            a = {
              setState: n,
              getState: s,
              getInitialState: () => o,
              subscribe: (e) => (r.add(e), () => r.delete(e)),
            },
            o = (t = e(n, s, a));
          return a;
        },
        a = (e) => (e ? s(e) : s),
        o = (e) => e,
        i = (e) => {
          let t = a(e),
            r = (e) =>
              (function (e, t = o) {
                let r = n.useSyncExternalStore(
                  e.subscribe,
                  () => t(e.getState()),
                  () => t(e.getInitialState())
                );
                return n.useDebugValue(r), r;
              })(t, e);
          return Object.assign(r, t), r;
        },
        l = (e) => (e ? i(e) : i);
    },
  },
]);
