export const redirects = JSON.parse("{}")

export const routes = Object.fromEntries([
  ["/", { loader: () => import(/* webpackChunkName: "index.html" */"/home/user/workspace/pages-fix-test-build-vuepress/src/.vuepress/.temp/pages/index.html.js"), meta: {"title":"Hello VuePress"} }],
  ["/404.html", { loader: () => import(/* webpackChunkName: "404.html" */"/home/user/workspace/pages-fix-test-build-vuepress/src/.vuepress/.temp/pages/404.html.js"), meta: {"title":""} }],
]);
