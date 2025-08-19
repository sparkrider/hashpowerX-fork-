(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [195],
  {
    7801: function (e, t, n) {
      (window.__NEXT_P = window.__NEXT_P || []).push([
        "/blog",
        function () {
          return n(5898);
        },
      ]);
    },
    5209: function (e, t, n) {
      "use strict";
      n.d(t, {
        J$: function () {
          return l;
        },
      });
      var a = n(7066),
        i = n(129),
        s = n.n(i);
      let r = "".concat(
          "https://brave-advice-345c82189d.strapiapp.com",
          "/api"
        ),
        l = async (e) => {
          let {
            limit: t,
            filters: n,
            searchTerm: i,
            locale: l,
            sortOrder: o,
          } = e;
          try {
            let e = {
              populate: ["topics", "authors"],
              pagination: { pageSize: t || void 0 },
              sort: "latest" === o ? "publishedDate:desc" : "publishedDate:asc",
              locale: l || "en",
              filters: {},
            };
            n && n.length > 0 && (e.filters = { topics: { id: { $in: n } } }),
              i &&
                (e.filters.$or = [
                  { title: { $containsi: i } },
                  { topics: { name: { $containsi: i } } },
                ]);
            let c = s().stringify(e, { encode: !1, arrayFormat: "indices" });
            return (await a.Z.get("".concat(r, "/blogs?").concat(c))).data;
          } catch (e) {
            throw Error("Failed to fetch Blogs");
          }
        };
    },
    9414: function (e, t, n) {
      "use strict";
      var a = n(5893),
        i = n(9008),
        s = n.n(i);
      let r = (e) => {
        let { title: t, description: n, siteName: i, url: r, image: l } = e;
        return (0, a.jsxs)(s(), {
          children: [
            (0, a.jsx)("title", { children: t }),
            (0, a.jsx)("meta", { name: "description", content: n }),
            (0, a.jsx)("meta", { property: "og:title", content: t }),
            (0, a.jsx)("meta", { property: "og:description", content: n }),
            (0, a.jsx)("meta", { property: "og:site_name", content: i }),
            (0, a.jsx)("meta", { property: "og:locale", content: "en_US" }),
            (0, a.jsx)("meta", { property: "og:type", content: "website" }),
            (0, a.jsx)("meta", { property: "og:url", content: r }),
            (0, a.jsx)("meta", { property: "og:image", content: l }),
            (0, a.jsx)("meta", {
              name: "twitter:card",
              content: "summary_large_image",
            }),
            (0, a.jsx)("meta", { name: "twitter:title", content: t }),
            (0, a.jsx)("meta", { name: "twitter:description", content: n }),
            (0, a.jsx)("meta", { name: "twitter:image", content: l }),
          ],
        });
      };
      (r.defaultProps = {
        title: "HashPower AI | Democratizing Access To Mining Innovation",
        description:
          "HashPower AI is revolutionizing the mining industry by bringing traditional operations on-chain. Join us in making crypto mining accessible for everyone.",
        url: "https://hashpowerx.com/",
        image: "/og.png",
        siteName: "Hashpower AI",
      }),
        (t.Z = r);
    },
    5898: function (e, t, n) {
      "use strict";
      n.r(t),
        n.d(t, {
          LanguageSwitcher: function () {
            return j;
          },
          __N_SSP: function () {
            return f;
          },
          default: function () {
            return v;
          },
        });
      var a = n(5893),
        i = n(5209),
        s = n(1375),
        r = n(442),
        l = n(9414),
        o = n(5675),
        c = n.n(o),
        d = n(7294);
      function m(e) {
        let {} = e;
        return (0, a.jsx)("div", {
          className:
            "overflow-hidden bg-hero bg-cover bg-bottom bg-no-repeat text-white",
          children: (0, a.jsx)(r.Z, {
            className: "",
            children: (0, a.jsxs)("div", {
              className:
                "relative h-[360px] max-h-[1080px] w-full md:h-[420px]",
              children: [
                (0, a.jsx)("div", { className: "pt-16" }),
                (0, a.jsx)(c(), {
                  src: "/assets/img/hero_section/hero_kv.png",
                  className: "absolute right-0 top-16 z-[8] -translate-y-1/4",
                  alt: "hero_kv.png",
                  width: 448,
                  height: 1232,
                }),
                (0, a.jsxs)("div", {
                  className: "relative z-[10] flex flex-col gap-5",
                  children: [
                    (0, a.jsx)("div", {
                      className:
                        "text-1 text-[10vw] font-light leading-[12.8vw] tracking-wide text-white md:text-[3.85rem] md:leading-[5rem]",
                      children:
                        "Exploring the Future of Decentralized Technology",
                    }),
                    (0, a.jsx)("div", {
                      className:
                        "leading-[2rem] text-gray md:block md:max-w-[47%] md:text-[1.35rem] md:leading-[2.3rem]",
                      children:
                        "Discover the latest news and insights our ecosystem, covering blockchain technology, DeFi trends.",
                    }),
                  ],
                }),
              ],
            }),
          }),
        });
      }
      var h = n(4927),
        x = n(1664),
        u = n.n(x),
        g = n(532),
        p = n(1163),
        f = !0;
      function v(e) {
        let {} = e,
          { t, i18n: n } = (0, g.$G)("common"),
          [o, c] = (0, d.useState)(!1),
          [x, p] = (0, d.useState)([]),
          f = n.language;
        return (
          (0, d.useEffect)(() => {
            (async () => {
              c(!0);
              let e = await (0, i.J$)({
                locale: (0, h.x2)(f),
                sortOrder: "latest",
              });
              (null == e ? void 0 : e.data) && p(e.data), c(!1);
            })();
          }, [f]),
          (0, a.jsxs)("div", {
            children: [
              (0, a.jsx)(l.Z, { title: "Hashpower AI Blog" }),
              (0, a.jsx)(m, {}),
              (0, a.jsxs)(r.Z, {
                children: [
                  (0, a.jsxs)("div", {
                    className: "flex w-full flex-wrap justify-between",
                    children: [
                      (0, a.jsx)("div", {
                        className:
                          "border-l-[1px] border-l-lime pl-4 text-[2rem] font-light tracking-wide text-gray md:col-span-6",
                        children: "Latest News",
                      }),
                      (0, a.jsx)(j, {}),
                    ],
                  }),
                  (0, a.jsx)("div", {
                    className: "flex flex-col",
                    children: x.map((e) =>
                      (0, a.jsxs)(
                        "div",
                        {
                          className:
                            "grid grid-cols-12 border-b-[1px] border-dashed border-b-lime py-8 transition-all duration-500 hover:scale-[1.02]",
                          children: [
                            (0, a.jsx)("div", {
                              className:
                                "col-span-12 mt-1 text-[1.2rem] text-gray md:col-span-3",
                              children: (0, h.p6)(e.publishedDate),
                            }),
                            (0, a.jsxs)("div", {
                              className:
                                "col-span-12 flex flex-col gap-6 text-gray md:col-span-9",
                              children: [
                                (0, a.jsx)(u(), {
                                  href: "/blog/".concat(e.slug),
                                  children: (0, a.jsx)("div", {
                                    className:
                                      "text-[1.8rem] font-light text-white",
                                    children: e.title,
                                  }),
                                }),
                                (0, a.jsx)("div", {
                                  className: "flex gap-4",
                                  children:
                                    null == e
                                      ? void 0
                                      : e.authors.map((e) =>
                                          (0, a.jsx)(
                                            "div",
                                            {
                                              className: "text-gray",
                                              children: e.name,
                                            },
                                            e.id
                                          )
                                        ),
                                }),
                                (0, a.jsx)("div", {
                                  className: "flex gap-4",
                                  children:
                                    null == e
                                      ? void 0
                                      : e.topics.map((e) =>
                                          (0, a.jsx)(
                                            s.Z,
                                            { children: e.name },
                                            e.id
                                          )
                                        ),
                                }),
                              ],
                            }),
                          ],
                        },
                        e.id
                      )
                    ),
                  }),
                ],
              }),
            ],
          })
        );
      }
      function j() {
        let e = (0, p.useRouter)(),
          { i18n: t } = (0, g.$G)("common"),
          n = t.language,
          i = (t) => {
            e.push(e.asPath, e.asPath, { locale: t });
          },
          s = () => {
            i("en" === n ? "zh-HK" : "en");
          };
        return (0, a.jsx)("div", {
          className: "flex gap-2",
          children: (0, a.jsxs)("div", {
            className: "lang-switcher blog",
            onClick: () => s(),
            children: [
              (0, a.jsx)("div", {
                className: "float-gradient ".concat(
                  "en" === n ? "left" : "right"
                ),
              }),
              (0, a.jsx)("button", {
                className: "eng blog outline-none ".concat(
                  "en" === n ? "active" : ""
                ),
                children: "EN",
              }),
              (0, a.jsx)("button", {
                className: "zh outline-none ".concat(
                  "zh-HK" === n ? "active" : ""
                ),
                children: (0, a.jsx)("span", {
                  className: "whitespace-nowrap",
                  children: "中文",
                }),
              }),
            ],
          }),
        });
      }
    },
    4927: function (e, t, n) {
      "use strict";
      n.d(t, {
        Ev: function () {
          return r;
        },
        p6: function () {
          return i;
        },
        x2: function () {
          return s;
        },
      });
      var a = n(3592);
      let i = (e) => {
          let t = new Date(e);
          return (0, a.WU)(t, "MMM d, yyyy");
        },
        s = (e) => ("zh-HK" === e ? "zh-Hans-HK" : e),
        r = (e) => ("zh-Hans-HK" === e ? "zh-HK" : e);
    },
    4654: function () {},
  },
  function (e) {
    e.O(0, [793, 888, 774, 179], function () {
      return e((e.s = 7801));
    }),
      (_N_E = e.O());
  },
]);
