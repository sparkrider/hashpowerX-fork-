(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [492],
  {
    1127: function (e, t, l) {
      (window.__NEXT_P = window.__NEXT_P || []).push([
        "/blog/[slug]",
        function () {
          return l(7811);
        },
      ]);
    },
    5209: function (e, t, l) {
      "use strict";
      l.d(t, {
        J$: function () {
          return r;
        },
      });
      var s = l(7066),
        i = l(129),
        a = l.n(i);
      let n = "".concat(
          "https://brave-advice-345c82189d.strapiapp.com",
          "/api"
        ),
        r = async (e) => {
          let {
            limit: t,
            filters: l,
            searchTerm: i,
            locale: r,
            sortOrder: c,
          } = e;
          try {
            let e = {
              populate: ["topics", "authors"],
              pagination: { pageSize: t || void 0 },
              sort: "latest" === c ? "publishedDate:desc" : "publishedDate:asc",
              locale: r || "en",
              filters: {},
            };
            l && l.length > 0 && (e.filters = { topics: { id: { $in: l } } }),
              i &&
                (e.filters.$or = [
                  { title: { $containsi: i } },
                  { topics: { name: { $containsi: i } } },
                ]);
            let o = a().stringify(e, { encode: !1, arrayFormat: "indices" });
            return (await s.Z.get("".concat(n, "/blogs?").concat(o))).data;
          } catch (e) {
            throw Error("Failed to fetch Blogs");
          }
        };
    },
    9414: function (e, t, l) {
      "use strict";
      var s = l(5893),
        i = l(9008),
        a = l.n(i);
      let n = (e) => {
        let { title: t, description: l, siteName: i, url: n, image: r } = e;
        return (0, s.jsxs)(a(), {
          children: [
            (0, s.jsx)("title", { children: t }),
            (0, s.jsx)("meta", { name: "description", content: l }),
            (0, s.jsx)("meta", { property: "og:title", content: t }),
            (0, s.jsx)("meta", { property: "og:description", content: l }),
            (0, s.jsx)("meta", { property: "og:site_name", content: i }),
            (0, s.jsx)("meta", { property: "og:locale", content: "en_US" }),
            (0, s.jsx)("meta", { property: "og:type", content: "website" }),
            (0, s.jsx)("meta", { property: "og:url", content: n }),
            (0, s.jsx)("meta", { property: "og:image", content: r }),
            (0, s.jsx)("meta", {
              name: "twitter:card",
              content: "summary_large_image",
            }),
            (0, s.jsx)("meta", { name: "twitter:title", content: t }),
            (0, s.jsx)("meta", { name: "twitter:description", content: l }),
            (0, s.jsx)("meta", { name: "twitter:image", content: r }),
          ],
        });
      };
      (n.defaultProps = {
        title: "HashPower AI | Democratizing Access To Mining Innovation",
        description:
          "HashPower AI is revolutionizing the mining industry by bringing traditional operations on-chain. Join us in making crypto mining accessible for everyone.",
        url: "https://hashpowerx.com/",
        image: "/og.png",
        siteName: "Hashpower AI",
      }),
        (t.Z = n);
    },
    7811: function (e, t, l) {
      "use strict";
      l.r(t),
        l.d(t, {
          __N_SSG: function () {
            return $;
          },
          default: function () {
            return D;
          },
        });
      var s = l(5893),
        i = l(7294),
        a = l(5209),
        n = l(9414),
        r = l(5675),
        c = l.n(r),
        o = l(1664),
        d = l.n(o),
        x = l(9754),
        h = l(2549),
        u = l(6492),
        m = l.n(u),
        p = l(978);
      l(6702);
      var g = l(6025);
      let v = (e) => {
          let { body: t } = e,
            [l, a] = (0, i.useState)(!1),
            [n, r] = (0, i.useState)(null);
          return (
            (0, i.useEffect)(() => {
              let e = document.querySelector(".rich-text");
              e &&
                (e.innerHTML = e.innerHTML.replace(
                  /\[([^\]]+)](:?)/g,
                  (e, t, l) => {
                    let s = t.trim(),
                      i = m().encode(s);
                    return l
                      ? '<span id="'.concat(i, '" >[').concat(s, "]</span>")
                      : '<a href="#'.concat(i, '">[').concat(s, "]</a>");
                  }
                )),
                e.querySelectorAll("ol[start]").forEach((e) => {
                  let t = parseInt(e.getAttribute("start") || "1", 10) - 1;
                  e.style.counterReset = "list-counter ".concat(t);
                }),
                e.querySelectorAll("img").forEach((e) => {
                  e.addEventListener("click", () => {
                    r(e.src), a(!0);
                  });
                }),
                e.querySelectorAll("table").forEach((e) => {
                  var t;
                  let l = document.createElement("div");
                  l.classList.add("w-full", "overflow-x-auto"),
                    null === (t = e.parentNode) ||
                      void 0 === t ||
                      t.insertBefore(l, e),
                    l.appendChild(e);
                });
            }, [t]),
            (0, i.useEffect)(() => {
              let e = (e) => {
                "Escape" === e.key && a(!1);
              };
              return (
                window.addEventListener("keydown", e),
                () => {
                  window.removeEventListener("keydown", e);
                }
              );
            }, []),
            (0, s.jsxs)("div", {
              className: "rich-text",
              children: [
                (0, s.jsx)(x.U, { rehypePlugins: [h.Z], children: t }),
                n &&
                  (0, s.jsx)(p.Z, {
                    open: l,
                    onClose: () => a(!1),
                    "aria-labelledby": "modal-modal-title",
                    "aria-describedby": "modal-modal-description",
                    slotProps: {
                      backdrop: { sx: { backgroundColor: "rgba(0,0,0,0.8)" } },
                    },
                    children: (0, s.jsxs)("div", {
                      className:
                        "relative flex h-screen items-center justify-center outline-none",
                      onClick: (e) => {
                        a(!1);
                      },
                      children: [
                        (0, s.jsx)("button", {
                          className: "absolute right-0 top-0 z-[100] m-8",
                          onClick: (e) => {
                            a(!1);
                          },
                          children: (0, s.jsx)(c(), {
                            src: "/assets/img/button_close.svg",
                            alt: "button_close.svg",
                            width: 20,
                            height: 20,
                          }),
                        }),
                        (0, s.jsx)("div", {
                          className: "z-[99]",
                          onClick: (e) => {
                            e.stopPropagation();
                          },
                          children: (0, s.jsx)(g.Z, {
                            className: "h-auto w-[95vw] md:w-[60vw]",
                            src: n,
                            hasSpacer: !0,
                            zoomPreload: !0,
                            hideHint: !0,
                            hideCloseButton: !0,
                          }),
                        }),
                      ],
                    }),
                  }),
              ],
            })
          );
        },
        f = (e) => {
          let { title: t, body: l } = e;
          return (0, s.jsxs)("blockquote", {
            className: "quote",
            children: [
              (0, s.jsx)("p", { children: l }),
              (0, s.jsx)("footer", { children: t }),
            ],
          });
        },
        j = (e) => {
          var t, l, i, a;
          let { file: n } = e;
          return (0, s.jsx)("div", {
            className: "media my-3",
            children:
              ".pdf" === n.attributes.ext
                ? (0, s.jsxs)("div", {
                    className: "flex flex-col gap-4",
                    children: [
                      (0, s.jsx)("iframe", {
                        src: "".concat(
                          null === (t = n.attributes) || void 0 === t
                            ? void 0
                            : t.url
                        ),
                        width: "100%",
                        height: "600px",
                      }),
                      (0, s.jsx)(d(), {
                        className: "text-[14px]",
                        href: "".concat(
                          null === (l = n.attributes) || void 0 === l
                            ? void 0
                            : l.url
                        ),
                        children: n.attributes.name,
                      }),
                    ],
                  })
                : (0, s.jsx)(c(), {
                    src: "".concat(
                      null === (i = n.attributes) || void 0 === i
                        ? void 0
                        : i.url
                    ),
                    alt:
                      null === (a = n.attributes) || void 0 === a
                        ? void 0
                        : a.name,
                    width: 0,
                    height: 0,
                    sizes: "100vw",
                    style: { width: "100%", height: "auto" },
                  }),
          });
        },
        b = () =>
          (0, s.jsx)("div", {
            className: "slider",
            children: (0, s.jsx)("p", { children: "Slider component" }),
          });
      var w = (e) => {
          let { blocks: t } = e;
          return (
            (0, i.useEffect)(() => {
              document.querySelectorAll(".blocks a").forEach((e) => {
                var t;
                (
                  null === (t = e.getAttribute("href")) || void 0 === t
                    ? void 0
                    : t.startsWith("#")
                )
                  ? (e.setAttribute("target", "_self"),
                    e.setAttribute("class", "internal"))
                  : e.setAttribute("target", "_blank");
              });
            }, [t]),
            (0, s.jsx)("div", {
              className: "blocks",
              children: t.map((e) => {
                switch (e.__component) {
                  case "shared.rich-text":
                    return (0, s.jsx)(v, { body: e.body }, e.id);
                  case "shared.quote":
                    return (0, s.jsx)(
                      f,
                      { title: e.title, body: e.body },
                      e.id
                    );
                  case "shared.media":
                    return (0, s.jsx)(j, { file: e.file.data }, e.id);
                  case "shared.slider":
                    return (0, s.jsx)(b, {}, e.id);
                  default:
                    return null;
                }
              }),
            })
          );
        },
        N = l(4927),
        y = l(9317),
        k = l(5152),
        E = l.n(k),
        _ = l(4855),
        S = l(6501),
        C = l(6486),
        z = l.n(C),
        H = l(1163),
        A = l(9673),
        q = l(1375),
        L = l(442);
      let Z = E()(
          () =>
            l
              .e(258)
              .then(l.bind(l, 8258))
              .then((e) => e.TwitterShareButton),
          { loadableGenerated: { webpack: () => [null] }, ssr: !1 }
        ),
        M = E()(
          () =>
            l
              .e(258)
              .then(l.bind(l, 8258))
              .then((e) => e.FacebookShareButton),
          { loadableGenerated: { webpack: () => [null] }, ssr: !1 }
        ),
        P = E()(
          () =>
            l
              .e(258)
              .then(l.bind(l, 8258))
              .then((e) => e.LinkedinShareButton),
          { loadableGenerated: { webpack: () => [null] }, ssr: !1 }
        ),
        O =
          ".article-detail h1,.article-detail h2,.article-detail h3,.article-detail h4, .article-detail h5,.article-detail h6";
      function T(e) {
        var t, l;
        let { data: a, otherArticles: n, langSwitcher: r } = e,
          [c, o] = (0, i.useState)(null),
          [x, h] = (0, i.useState)(0),
          [u, p] = (0, i.useState)(!1),
          [g, v] = (0, i.useState)(!1);
        (0, H.useRouter)(),
          (0, i.useEffect)(() => {
            let e = document.querySelector(".article-detail"),
              t = () => {
                if (!e) return;
                let { scrollTop: t } = document.documentElement,
                  l = e.scrollHeight;
                h(Math.round((Math.min(Math.max(t - 150, 0), l) / l) * 100));
              };
            return (
              window.addEventListener("scroll", t),
              () => window.removeEventListener("scroll", t)
            );
          }, []);
        let f = (e) => {
            p(!1);
            let t = window.innerHeight > 640 ? 34 : 40;
            document.querySelectorAll(O).forEach((l) => {
              if (
                z().isEqual(z().toLower(l.textContent || ""), z().toLower(e))
              ) {
                let e = l.getBoundingClientRect().top + window.scrollY,
                  s = (window.innerHeight * t) / 100;
                window.scrollTo({
                  top: e - s + l.clientHeight / 2,
                  behavior: "smooth",
                });
                return;
              }
            });
          },
          j = (e) => {
            let { id: t, text: l, currLevel: i = 1, children: a } = e,
              n = m().decode(l.replace(/<\/?[^>]+(>|$)/g, ""));
            return (0, s.jsxs)(
              "div",
              {
                className: "relative flex flex-col gap-5",
                children: [
                  (0, s.jsxs)("div", {
                    className:
                      "relative z-20 flex cursor-pointer items-start gap-2 text-[15px] transition-all hover:text-[#d7ff0f] ".concat(
                        c === n && "font-bold text-[#d7ff0f]"
                      ),
                    onClick: () => f(n),
                    children: [
                      (0, s.jsx)("div", {
                        className:
                          "mt-2 h-[8px] min-h-[8px] w-[8px] min-w-[8px] ".concat(
                            2 === i
                              ? "rounded bg-lime"
                              : 3 === i
                              ? "rounded border-[1px] bg-lime"
                              : 4 === i
                              ? "bg-lime"
                              : 5 === i
                              ? "border-[1px] bg-lime"
                              : "",
                            " "
                          ),
                      }),
                      (0, s.jsx)("div", {
                        className: "line-clamp-2 pr-3",
                        children: n,
                      }),
                    ],
                  }),
                  a &&
                    a.length > 0 &&
                    (0, s.jsx)("div", {
                      className: "flex flex-col gap-5 pl-6",
                      children: a.map((e) => j({ ...e, currLevel: i + 1 })),
                    }),
                ],
              },
              t
            );
          },
          b = () =>
            (0, s.jsx)("div", {
              className: "relative flex flex-col gap-8 py-6",
              children: a.tableOfContents && a.tableOfContents.map((e) => j(e)),
            });
        return (0, s.jsxs)("div", {
          children: [
            (0, s.jsx)("div", {
              className:
                "overflow-hidden bg-hero bg-cover bg-bottom bg-no-repeat text-white",
              children: (0, s.jsx)(L.Z, {
                className: "",
                children: (0, s.jsxs)("div", {
                  className: "relative h-fit w-full py-5",
                  children: [
                    (0, s.jsx)("div", { className: "pt-16" }),
                    (0, s.jsxs)("div", {
                      className: "flex flex-col gap-5",
                      children: [
                        (0, s.jsx)("h1", {
                          className:
                            "text-1 text-[8vw] font-light leading-[10.8vw] tracking-wide text-white md:text-[2.8rem] md:leading-[3.5rem]",
                          children: a.title,
                        }),
                        (0, s.jsx)("div", {
                          className: "flex gap-4",
                          children:
                            null == a
                              ? void 0
                              : a.authors.map((e) =>
                                  (0, s.jsx)(
                                    "div",
                                    {
                                      className: "text-gray",
                                      children: e.name,
                                    },
                                    e.id
                                  )
                                ),
                        }),
                        (0, s.jsx)("div", {
                          className: "flex gap-4",
                          children:
                            null == a
                              ? void 0
                              : a.topics.map((e) =>
                                  (0, s.jsx)(q.Z, { children: e.name }, e.id)
                                ),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
            (0, s.jsxs)(L.Z, {
              className: "!gap-0 pt-5 text-white",
              children: [
                (0, s.jsx)("div", {
                  className:
                    "sticky top-[75px] z-50 bg-black pb-3 pt-4 transition-all duration-500 md:relative md:top-0 md:py-1 md:pb-1 md:pt-5",
                  children: (0, s.jsxs)("div", {
                    className: "relative mb-5 md:hidden",
                    children: [
                      (0, s.jsxs)("div", {
                        className: "flex items-center justify-between",
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "flex h-[56px] w-[100%] items-center justify-between rounded-full border-[1px] border-[#666] px-4",
                            onClick: () => {
                              p(!u), v(!1);
                            },
                            children: (0, s.jsx)("div", {
                              className: "w-[85%] truncate",
                              children:
                                (null == a ? void 0 : a.tableOfContents[0]) &&
                                (c ||
                                  m().decode(
                                    null == a
                                      ? void 0
                                      : null === (t = a.tableOfContents[0]) ||
                                        void 0 === t
                                      ? void 0
                                      : t.text.replace(/<\/?[^>]+(>|$)/g, "")
                                  )),
                            }),
                          }),
                          (0, s.jsx)("button", {
                            onClick: () => {
                              v(!g), p(!1);
                            },
                            children: (0, s.jsx)(y.Q, {
                              src: "/assets/img/icon/blog/3-dots.svg",
                            }),
                          }),
                        ],
                      }),
                      u &&
                        (0, s.jsx)("div", {
                          className:
                            "absolute h-screen w-full overflow-auto bg-black pb-[30vh]",
                          children: (0, s.jsx)(b, {}),
                        }),
                      g &&
                        (0, s.jsxs)("div", {
                          className:
                            "absolute flex w-full flex-col items-center gap-5 bg-black px-5 py-4 text-center",
                          children: [
                            (0, s.jsx)("div", {
                              className: "text-[14px] uppercase",
                              children: "share",
                            }),
                            (0, s.jsx)("div", {
                              className: "flex w-full justify-evenly",
                              children: (0, s.jsx)(B, { data: a }),
                            }),
                          ],
                        }),
                    ],
                  }),
                }),
                (0, s.jsxs)("div", {
                  className:
                    "grid grid-cols-1 md:grid-cols-12 md:gap-[20px] xl:gap-[100px]",
                  children: [
                    (0, s.jsxs)("div", {
                      className: "article-detail col-span-2 md:col-span-8",
                      children: [
                        (0, s.jsxs)("div", {
                          className: "my-2 flex flex-wrap justify-between",
                          children: [
                            (0, s.jsx)("div", {
                              className:
                                "col-span-12 mt-1 border-l-[1px] border-lime px-3 text-[1.2rem] font-medium text-white md:col-span-3",
                              children: (0, N.p6)(a.publishedDate),
                            }),
                            null == r ? void 0 : r(),
                          ],
                        }),
                        (0, s.jsx)(K, {
                          blocks: a.blocks,
                          setActiveOutline: o,
                        }),
                      ],
                    }),
                    (0, s.jsx)("div", {
                      className: "col-span-1 md:col-span-4",
                      children: (0, s.jsxs)("div", {
                        className:
                          "hidden h-[calc(100vh-200px)] transition-all duration-500 md:sticky md:top-[110px] md:block",
                        children: [
                          (0, s.jsx)("div", {
                            className: "mb-5 text-[20px]",
                            children: "Share",
                          }),
                          (0, s.jsx)("div", {
                            className: "mb-8 flex gap-4",
                            children: (0, s.jsx)(B, { data: a }),
                          }),
                          (0, s.jsx)("div", {
                            className: "mt-10 text-[20px]",
                            children: "Content",
                          }),
                          (0, s.jsx)("div", {
                            className:
                              "box-ui-scroll-bar ml-3 flex h-[calc(100vh-335px)] flex-col gap-5 overflow-y-auto",
                            children: (0, s.jsx)(b, {}),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, s.jsx)(L.Z, {
              className: "p-0",
              children: (0, s.jsxs)("div", {
                className: "mt-10",
                children: [
                  (0, s.jsx)("h1", {
                    className:
                      "border-l-[1px] border-lime px-3 text-[25px] capitalize text-gray",
                    children: "Read more",
                  }),
                  (0, s.jsx)("div", {
                    className: "flex w-full flex-col gap-5",
                    children:
                      null ===
                        (l = z().take(
                          null == n
                            ? void 0
                            : n.filter(
                                (e) => e.id !== (null == a ? void 0 : a.id)
                              ),
                          3
                        )) || void 0 === l
                        ? void 0
                        : l.map((e) =>
                            (0, s.jsxs)(
                              "div",
                              {
                                className:
                                  "grid w-full grid-cols-12 border-b-[1px] border-dashed border-b-lime py-8 transition-all duration-500 hover:scale-[1.02]",
                                children: [
                                  (0, s.jsx)("div", {
                                    className:
                                      "col-span-12 mt-1 text-[1.2rem] text-gray md:col-span-3",
                                    children: (0, N.p6)(e.publishedDate),
                                  }),
                                  (0, s.jsxs)("div", {
                                    className:
                                      "col-span-12 flex flex-col gap-6 text-gray md:col-span-9",
                                    children: [
                                      (0, s.jsx)(d(), {
                                        href: "/blog/".concat(e.slug),
                                        children: (0, s.jsx)("div", {
                                          className:
                                            "text-[1.8rem] font-light text-white",
                                          children: e.title,
                                        }),
                                      }),
                                      (0, s.jsx)("div", {
                                        className: "flex gap-4",
                                        children:
                                          null == e
                                            ? void 0
                                            : e.authors.map((e) =>
                                                (0, s.jsx)(
                                                  "div",
                                                  {
                                                    className: "text-gray",
                                                    children: e.name,
                                                  },
                                                  e.id
                                                )
                                              ),
                                      }),
                                      (0, s.jsx)("div", {
                                        className: "flex gap-4",
                                        children:
                                          null == e
                                            ? void 0
                                            : e.topics.map((e) =>
                                                (0, s.jsx)(
                                                  q.Z,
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
            }),
          ],
        });
      }
      let B = (e) => {
          let { data: t } = e;
          return (0, s.jsxs)(s.Fragment, {
            children: [
              (0, s.jsx)(Z, {
                title: t.title,
                url: ""
                  .concat("https://hashpowerx.com", "/blog/")
                  .concat(t.slug),
                children: (0, s.jsx)(A.K, {
                  children: (0, s.jsx)(c(), {
                    src: "/assets/img/icon/blog/x-w.svg",
                    width: 20,
                    height: 20,
                    alt: "x_w",
                  }),
                }),
              }),
              (0, s.jsx)(P, {
                url: ""
                  .concat("https://hashpowerx.com", "/blog/")
                  .concat(t.slug),
                children: (0, s.jsx)(A.K, {
                  children: (0, s.jsx)(c(), {
                    src: "/assets/img/icon/blog/linkedin-w.svg",
                    width: 20,
                    height: 20,
                    alt: "x_w",
                  }),
                }),
              }),
              (0, s.jsx)(M, {
                url: ""
                  .concat("https://hashpowerx.com", "/blog/")
                  .concat(t.slug),
                children: (0, s.jsx)(A.K, {
                  children: (0, s.jsx)(c(), {
                    src: "/assets/img/icon/blog/fb-w.svg",
                    width: 12.5,
                    height: 20,
                    alt: "x_w",
                  }),
                }),
              }),
              (0, s.jsx)(_.CopyToClipboard, {
                text: ""
                  .concat("https://hashpowerx.com", "/blog/")
                  .concat(t.slug),
                onCopy: () => (0, S.ZP)("copied"),
                children: (0, s.jsx)("span", {
                  children: (0, s.jsx)(A.K, {
                    children: (0, s.jsx)(c(), {
                      src: "/assets/img/icon/blog/url-w.svg",
                      width: 12.5,
                      height: 20,
                      alt: "x_w",
                    }),
                  }),
                }),
              }),
            ],
          });
        },
        K = (e) => {
          let { blocks: t, setActiveOutline: l } = e;
          return (
            (0, i.useEffect)(() => {
              let e = new IntersectionObserver(
                (e) => {
                  e.forEach((e) => {
                    e.isIntersecting && l(e.target.textContent);
                  });
                },
                { rootMargin: "-30% 0px -60% 0px" }
              );
              return (
                document.querySelectorAll(O).forEach((t) => e.observe(t)),
                () => e.disconnect()
              );
            }, [t, l]),
            (0, s.jsx)(w, { blocks: t })
          );
        };
      var $ = !0;
      function D(e) {
        let { articleData: t } = e,
          l = (0, H.useRouter)(),
          [r, c] = (0, i.useState)(null);
        return ((0, i.useEffect)(() => {
          (async function () {
            c(
              (
                await (0, a.J$)({
                  limit: 3,
                  sortOrder: "latest",
                  locale: (0, N.x2)(l.locale || "en"),
                })
              ).data
            );
          })();
        }, [l]),
        t)
          ? (0, s.jsxs)("div", {
              children: [
                (0, s.jsx)(n.Z, {
                  title: "".concat(t.title, " - Hashpower AI Blog"),
                  description: "".concat(t.description),
                }),
                (0, s.jsx)("div", {
                  children: (0, s.jsx)(T, {
                    data: t,
                    otherArticles: r,
                    langSwitcher: () =>
                      (0, s.jsx)(R, { localizations: t.localizations || [] }),
                  }),
                }),
              ],
            })
          : (0, s.jsx)("div", {
              className: "gs--back-in my-[100px] h-screen",
              children: (0, s.jsx)("div", {
                className: "h-screen",
                children: (0, s.jsxs)("div", {
                  className:
                    "flex h-[80vh] w-full flex-col justify-center gap-2 text-center",
                  children: [
                    (0, s.jsx)("div", {
                      className: "text-bl-red text-[28px] md:text-[32px]",
                      children: "Not found",
                    }),
                    (0, s.jsx)("div", {
                      className: "text-[16px] text-[#999] md:text-[20px]",
                      children:
                        "Try adjusting your search or filter to find the article you’re looking for",
                    }),
                  ],
                }),
              }),
            });
      }
      let R = (e) => {
        let { localizations: t } = e,
          l = (0, H.useRouter)(),
          { locale: i } = l,
          a = Array.isArray(t) ? t : [];
        return 0 === a.length
          ? null
          : (0, s.jsx)("div", {
              className: "flex gap-2",
              children: (0, s.jsxs)("div", {
                className: "lang-switcher blog text-nowrap",
                onClick: () => {
                  let e = a.find((e) => e.locale !== i);
                  e &&
                    l.push("/blog/".concat(e.slug), void 0, {
                      locale: (0, N.Ev)(e.locale),
                    });
                },
                children: [
                  (0, s.jsx)("div", {
                    className: "float-gradient ".concat(
                      "en" === i ? "left" : "right"
                    ),
                  }),
                  (0, s.jsx)("button", {
                    className: "eng ".concat("en" === i ? "active" : ""),
                    children: "EN",
                  }),
                  (0, s.jsx)("button", {
                    className: "zh ".concat("en" !== i ? "active" : ""),
                    children: "中文",
                  }),
                ],
              }),
            });
      };
    },
    4927: function (e, t, l) {
      "use strict";
      l.d(t, {
        Ev: function () {
          return n;
        },
        p6: function () {
          return i;
        },
        x2: function () {
          return a;
        },
      });
      var s = l(3592);
      let i = (e) => {
          let t = new Date(e);
          return (0, s.WU)(t, "MMM d, yyyy");
        },
        a = (e) => ("zh-HK" === e ? "zh-Hans-HK" : e),
        n = (e) => ("zh-Hans-HK" === e ? "zh-HK" : e);
    },
    4654: function () {},
  },
  function (e) {
    e.O(0, [662, 793, 620, 888, 774, 179], function () {
      return e((e.s = 1127));
    }),
      (_N_E = e.O());
  },
]);
