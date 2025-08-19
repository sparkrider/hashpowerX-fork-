(self.__BUILD_MANIFEST = (function (s) {
  return {
    __rewrites: { afterFiles: [], beforeFiles: [], fallback: [] },
    "/": [
      "static/chunks/ee8b1517-9afc55373e8a5ce0.js",
      "static/chunks/89-9ed88c386282f606.js",
      "static/css/126acce611cc7b99.css",
      "static/chunks/pages/index-f5dee94dae6c8833.js",
    ],
    "/_error": ["static/chunks/pages/_error-77823ddac6993d35.js"],
    "/blog": [s, "static/chunks/pages/blog-d6718da402f96d59.js"],
    "/blog/[slug]": [
      "static/chunks/29107295-2a9ca7f07685bf37.js",
      s,
      "static/chunks/620-456f4e9349fc5e17.js",
      "static/css/322245d280185065.css",
      "static/chunks/pages/blog/[slug]-21a3e1a619b42929.js",
    ],
    sortedPages: ["/", "/_app", "/_error", "/blog", "/blog/[slug]"],
  };
})("static/chunks/793-d3ee7b9a49779c3d.js")),
  self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB();
