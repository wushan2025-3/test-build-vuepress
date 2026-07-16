import { GitContributors } from "/home/user/workspace/pages-fix-test-build-vuepress/node_modules/@vuepress/plugin-git/dist/client/components/GitContributors.js";

export default {
  enhance: ({ app }) => {
    app.component("GitContributors", GitContributors);
  },
};
