"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [58],
  {
    6058: function (e, t, n) {
      n.r(t),
        n.d(t, {
          default: function () {
            return f;
          },
        });
      var r = n(5893),
        u = n(7294),
        s = n(1248),
        c = n.n(s);
      function f(e) {
        let { animationData: t, loop: n = !1, autoplay: s = !1 } = e,
          f = (0, u.useRef)(null),
          [i, l] = (0, u.useState)(0),
          [a, o] = (0, u.useState)(null);
        return (
          (0, u.useEffect)(() => {
            if (f.current) {
              let e = c().loadAnimation({
                container: f.current,
                renderer: "svg",
                loop: n,
                autoplay: s,
                animationData: t,
              });
              return (
                o(e),
                e.addEventListener("complete", () => {
                  l((e) => e + 1);
                }),
                () => {
                  e.removeEventListener("complete", () => {}), e.destroy();
                }
              );
            }
          }, []),
          (0, u.useEffect)(() => {
            a && i < 5 && (a.setDirection(i % 2 == 0 ? 1 : -1), a.play());
          }, [i, a]),
          (0, r.jsx)("div", { ref: f })
        );
      }
    },
  },
]);
