import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const app = path.resolve(process.cwd(), "src/app");
const routes = [
  "page.tsx",
  "shop/page.tsx",
  "products/[slug]/page.tsx",
  "cart/page.tsx",
  "wishlist/page.tsx",
  "checkout/page.tsx",
  "orders/page.tsx",
  "orders/[orderNumber]/page.tsx",
  "login/page.tsx",
  "register/page.tsx",
  "forgot-password/page.tsx",
  "profile/page.tsx",
  "admin/page.tsx",
  "admin/dashboard/page.tsx",
  "admin/products/page.tsx",
  "admin/orders/page.tsx",
  "admin/customers/page.tsx",
  "admin/reviews/page.tsx",
  "admin/categories/page.tsx",
  "admin/collections/page.tsx",
  "admin/media/page.tsx",
  "admin/blog/page.tsx",
  "admin/pages/page.tsx",
  "admin/messages/page.tsx",
  "admin/admins/page.tsx",
  "admin/settings/page.tsx",
  "admin/payment-qr/page.tsx",
  "admin/forgot-password/page.tsx",
  "admin/orders/[number]/page.tsx",
  "admin/promotion/page.tsx",
  "admin/promotion/flash-sale/page.tsx",
  "admin/promotion/promo-codes/page.tsx",
  "about/page.tsx",
  "contact/page.tsx",
  "faqs/page.tsx",
  "store-locator/page.tsx",
  "help/page.tsx",
];

describe("App routes", () => {
  it.each(routes)("has %s", (route) => {
    expect(fs.existsSync(path.join(app, route))).toBe(true);
  });
});
