import { readFileSync } from "node:fs";
import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  // Lets the site work under a sub-path such as username.github.io/repo-name/
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy("src/CNAME");

  // Updates (blog posts), newest first
  eleventyConfig.addCollection("updates", (api) =>
    api.getFilteredByGlob("src/updates/*.md").sort((a, b) => b.date - a.date)
  );

  // Every photo attached to an update, plus standalone gallery photos
  eleventyConfig.addCollection("galleryImages", (api) => {
    const fromPosts = api
      .getFilteredByGlob("src/updates/*.md")
      .sort((a, b) => b.date - a.date)
      .flatMap((post) =>
        (post.data.images || []).map((img) => ({
          src: img.src,
          caption: img.caption || post.data.title,
          date: post.date,
          postUrl: post.url,
          postTitle: post.data.title,
        }))
      );
    const gallery = JSON.parse(readFileSync("src/_data/gallery.json", "utf8"));
    const standalone = (gallery.items || []).map((img) => ({
      ...img,
      date: img.date ? new Date(img.date) : null,
    }));
    return [...fromPosts, ...standalone].sort(
      (a, b) => (b.date || 0) - (a.date || 0)
    );
  });

  eleventyConfig.addFilter("readableDate", (d) =>
    new Date(d).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    })
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("usd", (n) =>
    "$" + Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 0 })
  );
  eleventyConfig.addFilter("percent", (raised, goal) =>
    goal ? Math.min(100, Math.round((raised / goal) * 100)) : 0
  );
  eleventyConfig.addFilter("findProject", (items, slug) =>
    (items || []).find((p) => p.slug === slug)
  );
  eleventyConfig.addFilter("initials", (name = "") =>
    name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase()
  );
  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
