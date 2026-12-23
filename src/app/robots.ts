import type { MetadataRoute } from "next"
import { getAppBaseUrl } from "@/lib/appUrl"

const BASE_URL = getAppBaseUrl()

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/admin/",
          "/provider",
          "/provider/",
          "/profile",
          "/profile/",
          "/dashboard",
          "/dashboard/",
          "/api/",
          "/login",
          "/signup",
          "/packages/*/book",
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
