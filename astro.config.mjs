import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://herstory.space",
  integrations: [sitemap()],
  redirects: {
    // 拆分「身心健康」→「身体健康 / 心理健康」后，保旧 URL 不 404
    "/blog/growth/身心健康/身体健康/月经知识科普/": "/blog/growth/身体健康/月经知识科普/",
    "/blog/growth/身心健康/身体健康/weight-and-health/": "/blog/growth/身体健康/weight-and-health/",
    "/blog/growth/身心健康/身体健康/cervical-cancer-hpv/": "/blog/growth/身体健康/cervical-cancer-hpv/",
    "/blog/growth/身心健康/身体健康/pcos/": "/blog/growth/身体健康/pcos/",
    "/blog/growth/身心健康/身体健康/contraception/": "/blog/growth/身体健康/contraception/",
    "/blog/growth/身心健康/身体健康/medical-autonomy/": "/blog/growth/身体健康/medical-autonomy/",
    "/blog/growth/身心健康/身体健康/gynecological-exam/": "/blog/growth/身体健康/gynecological-exam/",
    "/blog/growth/身心健康/身体健康/thyroid/": "/blog/growth/身体健康/thyroid/",
    "/blog/growth/身心健康/身体健康/osteoporosis/": "/blog/growth/身体健康/osteoporosis/",
    "/blog/growth/身心健康/身体健康/menopause-management/": "/blog/growth/身体健康/menopause-management/",
    "/blog/growth/身心健康/身体健康/breast-cancer-screening/": "/blog/growth/身体健康/breast-cancer-screening/",
    "/blog/growth/身心健康/身体健康/menopause-not-illness/": "/blog/growth/身体健康/menopause-not-illness/",
    "/blog/growth/身心健康/身体健康/period-poverty/": "/blog/growth/身体健康/period-poverty/",
    "/blog/growth/身心健康/心灵健康/emotional-labor-boundaries/": "/blog/growth/心理健康/emotional-labor-boundaries/",
    "/blog/growth/身心健康/心灵健康/如何建立边界感/": "/blog/growth/心理健康/如何建立边界感/",
    "/blog/growth/身心健康/chanhou-yiyu/": "/blog/growth/心理健康/chanhou-yiyu/",
  },
  markdown: {
    shikiConfig: {
      theme: "one-dark-pro",
      wrap: true,
    },
  },
  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
  },
  devToolbar: {
    enabled: false,
  },
  server: {
    port: 4321,
    host: true,

  },
});
