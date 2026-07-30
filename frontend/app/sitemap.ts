import type { MetadataRoute } from "next";

const baseUrl = "https://pdf-nep.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      priority: 1,
      changeFrequency: "weekly",
    },

    {
      url: `${baseUrl}/word-to-pdf`,
      priority: 0.9,
    },

    {
      url: `${baseUrl}/pdf-to-word`,
      priority: 0.9,
    },

    {
      url: `${baseUrl}/ppt-to-pdf`,
      priority: 0.9,
    },

    {
      url: `${baseUrl}/pdf-to-ppt`,
      priority: 0.9,
    },

    {
      url: `${baseUrl}/merge-pdf`,
      priority: 0.9,
    },

    {
      url: `${baseUrl}/split-pdf`,
      priority: 0.9,
    },

    {
      url: `${baseUrl}/compress-pdf`,
      priority: 0.9,
    },

    {
      url: `${baseUrl}/organize-pdf`,
      priority: 0.9,
    },

    {
      url: `${baseUrl}/protect-pdf`,
      priority: 0.9,
    },

    {
      url: `${baseUrl}/unlock-pdf`,
      priority: 0.9,
    },

    {
      url: `${baseUrl}/qr-generator`,
      priority: 0.8,
    },
  ];
}