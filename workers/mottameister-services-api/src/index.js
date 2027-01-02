import { record, report } from './home-report.js';
import { handlePrintQueue } from './print-queue.js';
import { handlePrintCamera } from './print-camera.js';
import { handlePrintLive } from './print-live.js';
import { calculateCombo, comboSku } from './shop-combo.js';
const defaultEnvironment = "test";
const maxCheckoutQuantity = 10;

const products = {
  [comboSku]: { sku: comboSku, title: "Monte seu combo", type: "combo", amount: 0, currency: "BRL", cobbleDollars: 0 },
  chunk_loader_1: {
    sku: "chunk_loader_1",
    title: "Chunk Loader — 1 chunk",
    type: "opac_forceload",
    amount: 99.9,
    currency: "BRL",
    cobbleDollars: 0,
    command: "opac-forceload grant {nick} 1",
  },
  cobbledollars_1m: {
    sku: "cobbledollars_1m",
    title: "1 mi CobbleDollars",
    type: "cobbledollars",
    amount: 9.9,
    currency: "BRL",
    cobbleDollars: 1000000,
    command: "cobbledollars give {nick} 1000000",
  },
  cobbledollars_5m: {
    sku: "cobbledollars_5m",
    title: "5 mi CobbleDollars",
    type: "cobbledollars",
    amount: 29.9,
    currency: "BRL",
    cobbleDollars: 5000000,
    command: "cobbledollars give {nick} 5000000",
  },
  cobbledollars_10m: {
    sku: "cobbledollars_10m",
    title: "10 mi CobbleDollars",
    type: "cobbledollars",
    amount: 39.9,
    currency: "BRL",
    cobbleDollars: 10000000,
    command: "cobbledollars give {nick} 10000000",
  },
  cobbledollars_15m: {
    sku: "cobbledollars_15m", title: "15 mi CobbleDollars", type: "cobbledollars",
    amount: 54.9, currency: "BRL", cobbleDollars: 15000000,
    command: "cobbledollars give {nick} 15000000",
  },
  cobbledollars_20m: {
    sku: "cobbledollars_20m",
    title: "20 mi CobbleDollars",
    type: "cobbledollars",
    amount: 69.9,
    currency: "BRL",
    cobbleDollars: 20000000,
    command: "cobbledollars give {nick} 20000000",
  },
  cobbledollars_30m: {
    sku: "cobbledollars_30m", title: "30 mi CobbleDollars", type: "cobbledollars",
    amount: 99.9, currency: "BRL", cobbleDollars: 30000000,
    command: "cobbledollars give {nick} 30000000",
  },
  claims_5: {
    sku: "claims_5",
    title: "5 Claims",
    type: "opac_claim_bonus",
    amount: 9.9,
    currency: "BRL",
    cobbleDollars: 0,
    claimChunks: 5,
    command: "opac-claims add {nick} 5",
  },
  claims_12: {
    sku: "claims_12",
    title: "12 Claims",
    type: "opac_claim_bonus",
    amount: 19.9,
    currency: "BRL",
    cobbleDollars: 0,
    claimChunks: 12,
    command: "opac-claims add {nick} 12",
  },
  claims_20: {
    sku: "claims_20", title: "20 Claims", type: "opac_claim_bonus",
    amount: 29.9, currency: "BRL", cobbleDollars: 0, claimChunks: 20,
    command: "opac-claims add {nick} 20",
  },
  claims_30: {
    sku: "claims_30",
    title: "30 Claims",
    type: "opac_claim_bonus",
    amount: 39.9,
    currency: "BRL",
    cobbleDollars: 0,
    claimChunks: 30,
    command: "opac-claims add {nick} 30",
  },
  claims_45: {
    sku: "claims_45", title: "45 Claims", type: "opac_claim_bonus",
    amount: 54.9, currency: "BRL", cobbleDollars: 0, claimChunks: 45,
    command: "opac-claims add {nick} 45",
  },
  claims_60: {
    sku: "claims_60", title: "60 Claims", type: "opac_claim_bonus",
    amount: 69.9, currency: "BRL", cobbleDollars: 0, claimChunks: 60,
    command: "opac-claims add {nick} 60",
  },
  coruja_plus: {
    sku: "coruja_plus",
    title: "Coruja de Bronze",
    type: "membership",
    amount: 24.9,
    currency: "BRL",
    cobbleDollars: 2000000,
    claimChunks: 5,
    shinyEggs: 1,
    membershipTier: "plus",
    membershipDays: 31,
    discountPercent: 10,
    command: "coruja-membership grant {nick} plus 2000000 5 1 31",
  },
  coruja_plus_plus: {
    sku: "coruja_plus_plus",
    title: "Coruja de Prata",
    type: "membership",
    amount: 39.9,
    currency: "BRL",
    cobbleDollars: 4000000,
    claimChunks: 5,
    shinyEggs: 2,
    membershipTier: "plus_plus",
    membershipDays: 31,
    discountPercent: 10,
    command: "coruja-membership grant {nick} plus_plus 4000000 5 2 31",
  },
  coruja_gold: {
    sku: "coruja_gold",
    title: "Coruja de Ouro",
    type: "membership",
    amount: 64.9,
    currency: "BRL",
    cobbleDollars: 10000000,
    claimChunks: 12,
    shinyEggs: 3,
    membershipTier: "gold",
    membershipDays: 31,
    discountPercent: 15,
    command: "coruja-membership grant {nick} gold 10000000 12 3 31",
  },
  coruja_diamond: {
    sku: "coruja_diamond", title: "Coruja de Diamante", type: "membership",
    amount: 99.9, currency: "BRL", cobbleDollars: 20000000,
    claimChunks: 20, shinyEggs: 4, membershipTier: "diamond",
    membershipDays: 31, discountPercent: 20,
    command: "coruja-membership grant {nick} diamond 20000000 20 4 31",
  },
  shiny_cookie: {
    sku: "shiny_cookie",
    title: "Star Cookie",
    type: "shiny_cookie",
    amount: 99.9,
    currency: "BRL",
    cobbleDollars: 0,
    command: "give {nick} shinycookie:star_cookie 1",
  },
  ace_trainer_toca: {
    sku: "ace_trainer_toca",
    title: "Ace Trainer da Toca",
    type: "manual_fulfillment",
    amount: 19.9,
    currency: "BRL",
    cobbleDollars: 0,
  },
  mundo_toca_download: {
    sku: "mundo_toca_download",
    title: "Download do mundo da Toca",
    type: "manual_fulfillment",
    amount: 20,
    currency: "BRL",
    cobbleDollars: 0,
  },
  kit_ferro: {
    sku: "kit_ferro",
    title: "Kit Explorador Ferro",
    type: "explorer_kit",
    amount: 9.9,
    currency: "BRL",
    cobbleDollars: 0,
    kitTier: "iron",
    command: "coruja-kit grant {nick} iron",
  },
  kit_diamante: {
    sku: "kit_diamante",
    title: "Kit Explorador Diamante",
    type: "explorer_kit",
    amount: 29.9,
    currency: "BRL",
    cobbleDollars: 0,
    kitTier: "diamond",
    command: "coruja-kit grant {nick} diamond",
  },
  kit_netherita: {
    sku: "kit_netherita",
    title: "Kit Explorador Netherita",
    type: "explorer_kit",
    amount: 89.9,
    currency: "BRL",
    cobbleDollars: 0,
    kitTier: "netherite",
    command: "coruja-kit grant {nick} netherite",
  },
};

const fallbackLeaderboard = [
  { rank: 1, name: "jotinha7b", amount: "11.6M" },
  { rank: 2, name: "Muniz_XD", amount: "10M" },
  { rank: 3, name: "Marru_XD", amount: "10M" },
  { rank: 4, name: "yRuizx", amount: "1.07M" },
  { rank: 5, name: "Shyad0u", amount: "878K" },
  { rank: 6, name: "Fortalzera", amount: "567K" },
  { rank: 7, name: "Fethr7350", amount: "323K" },
  { rank: 8, name: "yLoorenzoo", amount: "277K" },
  { rank: 9, name: "BiggieSm4llz", amount: "261K" },
  { rank: 10, name: "Miquesl", amount: "215K" },
];

const allowedOrigins = new Set([
  "https://mottameister.xyz",
  "https://www.mottameister.xyz",
  "http://localhost:3000",
  "http://localhost:5173",
]);

const json = (body, status = 200, request = null) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...corsHeaders(request),
  },
});

const corsHeaders = (request) => {
  const origin = request ? request.headers.get("origin") : "";
  const headers = {
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "authorization,content-type,x-shop-admin-token,x-shop-delivery-secret,x-shop-referral-secret",
    "Access-Control-Max-Age": "86400",
  };
  if (origin && allowedOrigins.has(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
};

const sanitizeText = (value, maxLength = 180) => String(value || "")
  .trim()
  .replace(/\s+/g, " ")
  .slice(0, maxLength);

const sanitizeMinecraftNick = (value) => {
  const nick = sanitizeText(value, 24);
  return /^[A-Za-z0-9_]{3,16}$/.test(nick) ? nick : "";
};

const normalizeMinecraftUuid = (value) => sanitizeText(value, 48).replace(/-/g, "").toLowerCase().slice(0, 32);

const getEnvironment = (env) => sanitizeText(env.SHOP_ENV || defaultEnvironment, 24) || defaultEnvironment;

const getProduct = (sku) => products[String(sku || "")] || null;

const roundMoney = (value) => Math.round(Number(value || 0) * 100) / 100;

const parseCheckoutQuantity = (value, product = null) => {
  const quantity = Number(value ?? 1);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > maxCheckoutQuantity) {
    throw Object.assign(new Error(`Quantidade deve ser entre 1 e ${maxCheckoutQuantity}.`), { statusCode: 400 });
  }
  if (["membership", "manual_fulfillment", "explorer_kit", "opac_forceload", "shiny_cookie", "combo"].includes(product?.type) && quantity !== 1) {
    throw Object.assign(new Error("Esse produto deve ser comprado uma unidade por vez."), { statusCode: 400 });
  }
  return quantity;
};

const getOrderQuantity = (order, product) => {
  const savedQuantity = Number(order.paymentValidation?.quantity || 0);
  if (Number.isInteger(savedQuantity) && savedQuantity > 0) return savedQuantity;

  const unitAmount = Number(product?.amount || 0);
  const orderAmount = Number(order.amount || 0);
  const amountQuantity = unitAmount > 0 ? orderAmount / unitAmount : 1;
  if (Number.isInteger(amountQuantity) && amountQuantity > 0) return amountQuantity;

  return 1;
};

const getOrderClaimChunks = (order, product) => {
  const savedChunks = Number(order.paymentValidation?.claimChunks || 0);
  if (Number.isInteger(savedChunks) && savedChunks > 0) return savedChunks;
  return Number(product?.claimChunks || 0) * getOrderQuantity(order, product);
};

const paidDeliveryStatuses = new Set([
  "paid_pending_delivery",
  "delivering",
  "delivery_failed",
  "delivered",
]);

const getPaidClaimBonusTotal = async (env, order) => {
  const rows = await env.DB.prepare(`
    SELECT o.id, o.sku, o.payment_validation, d.status AS delivery_status
    FROM shop_orders o
    LEFT JOIN shop_deliveries d ON d.environment = o.environment AND d.order_id = o.id
    WHERE o.environment = ?
      AND o.minecraft_uuid = ?
      AND o.paid_at != ''
      AND (o.archived_at IS NULL OR o.archived_at = '')
  `).bind(getEnvironment(env), order.minecraftUuid || "").all();

  return (rows.results || []).reduce((total, row) => {
    const product = getProduct(row.sku);
    if (!product || !["opac_claim_bonus", "membership", "combo"].includes(product.type)) return total;
    if (row.id !== order.id && !paidDeliveryStatuses.has(row.delivery_status || "")) return total;
    return total + getOrderClaimChunks({ paymentValidation: jsonParse(row.payment_validation, null), amount: 0 }, product);
  }, 0);
};

const getOrderDeliveryCommand = async (env, order, product) => {
  if (product.type === "combo") {
    const combo = order.paymentValidation?.combo;
    if (!combo?.hasAutomaticItems) throw new Error("Combo sem itens para entrega automatica.");
    const membership = combo.membershipSku ? getProduct(combo.membershipSku) : null;
    const totalClaims = combo.claimChunks > 0 ? await getPaidClaimBonusTotal(env, order) : 0;
    return ["coruja-combo", "grant", order.minecraftNick, combo.cobbleDollars, totalClaims,
      combo.shinyEggs, membership?.membershipTier || "none", membership?.membershipDays || 0,
      combo.shinyCookies, combo.hasChunkLoader ? 1 : 0].join(" ");
  }
  if (product.type === "cobbledollars") {
    const totalCobbleDollars = Number(order.cobbleDollars || product.cobbleDollars || 0);
    return `cobbledollars give ${order.minecraftNick} ${totalCobbleDollars}`;
  }

  if (product.type === "opac_claim_bonus") {
    return `opac-claims set ${order.minecraftNick} ${await getPaidClaimBonusTotal(env, order)}`;
  }

  if (product.type === "membership") {
    const quantity = getOrderQuantity(order, product);
    const totalCobbleDollars = Number(order.cobbleDollars || product.cobbleDollars || 0);
    const totalClaimChunks = getOrderClaimChunks(order, product);
    const paidClaimBonusTotal = await getPaidClaimBonusTotal(env, order);
    const shinyEggs = Number(product.shinyEggs || 0) * quantity;
    const membershipDays = Number(product.membershipDays || 31);
    return `coruja-membership grant ${order.minecraftNick} ${product.membershipTier} ${totalCobbleDollars} ${totalClaimChunks} ${shinyEggs} ${membershipDays} ${paidClaimBonusTotal}`;
  }

  if (product.type === "explorer_kit") {
    return `coruja-kit grant ${order.minecraftNick} ${product.kitTier}`;
  }

  return product.command.replace("{nick}", order.minecraftNick);
};

const normalizeCoupon = (value) => sanitizeText(value, 80).toUpperCase();

const parseTestCouponPairs = (env) => {
  const pairs = [];
  const legacyCoupon = normalizeCoupon(env.SHOP_TEST_COUPON);
  const legacySku = sanitizeText(env.SHOP_TEST_COUPON_SKU || "cobbledollars_1m", 80);
  if (legacyCoupon && legacySku) pairs.push({ coupon: legacyCoupon, sku: legacySku });

  // Keep supporting one secret that maps multiple test coupons to SKUs.
  const raw = String(env.SHOP_TEST_COUPONS || "").trim();
  if (!raw) return pairs;

  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      for (const item of parsed) {
        const coupon = normalizeCoupon(item?.coupon || item?.code);
        const sku = sanitizeText(item?.sku, 80);
        if (coupon && sku) pairs.push({ coupon, sku });
      }
      return pairs;
    }

    if (parsed && typeof parsed === "object") {
      for (const [couponValue, skuValue] of Object.entries(parsed)) {
        const coupon = normalizeCoupon(couponValue);
        const sku = sanitizeText(skuValue, 80);
        if (coupon && sku) pairs.push({ coupon, sku });
      }
      return pairs;
    }
  } catch {}

  for (const line of raw.split(/\r?\n|,/)) {
    const match = line.trim().match(/^([^:=]+)\s*[:=]\s*(\S+)$/);
    if (!match) continue;
    const coupon = normalizeCoupon(match[1]);
    const sku = sanitizeText(match[2], 80);
    if (coupon && sku) pairs.push({ coupon, sku });
  }

  return pairs;
};

const validateTestCoupon = async (payload, env) => {
  const coupon = normalizeCoupon(payload.coupon);
  if (!coupon) return "";
  const pairs = parseTestCouponPairs(env);
  let matched = null;
  for (const pair of pairs) {
    if (await isSafeEqual(coupon, pair.coupon)) {
      matched = pair;
      break;
    }
  }

  if (!matched) {
    throw Object.assign(new Error("Cupom invalido."), { statusCode: 400 });
  }
  if (String(payload.sku || "") !== matched.sku) {
    throw Object.assign(new Error(`Cupom de teste disponivel apenas para ${matched.sku}.`), { statusCode: 400 });
  }
  return coupon;
};

const parseBody = async (request) => {
  const text = await request.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    const error = new Error("JSON invalido.");
    error.statusCode = 400;
    throw error;
  }
};

const errorResponse = (error, request, fallback = "Nao foi possivel processar agora.") => {
  const status = error.statusCode || 500;
  return json({ error: status >= 500 ? fallback : error.message }, status, request);
};

const jsonParse = (value, fallback = null) => {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const isSafeEqual = async (received, expected) => {
  const left = new TextEncoder().encode(String(received || ""));
  const right = new TextEncoder().encode(String(expected || ""));
  const leftHash = new Uint8Array(await crypto.subtle.digest("SHA-256", left));
  const rightHash = new Uint8Array(await crypto.subtle.digest("SHA-256", right));
  let diff = left.length === right.length ? 0 : 1;
  for (let index = 0; index < leftHash.length; index += 1) diff |= leftHash[index] ^ rightHash[index];
  return diff === 0;
};

const bearerToken = (request) => {
  const authorization = request.headers.get("authorization") || "";
  return authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
};

const deliverySecret = (request) => request.headers.get("x-shop-delivery-secret") || bearerToken(request);

const adminSecret = (request) => request.headers.get("x-shop-admin-token") || bearerToken(request);

const referralSecret = (request) => request.headers.get("x-shop-referral-secret") || bearerToken(request);

const requireDeliveryAuth = async (request, env) => {
  if (!env.SHOP_DELIVERY_SECRET) throw Object.assign(new Error("SHOP_DELIVERY_SECRET ainda nao esta configurado."), { statusCode: 503 });
  if (!(await isSafeEqual(deliverySecret(request), env.SHOP_DELIVERY_SECRET))) throw Object.assign(new Error("Unauthorized."), { statusCode: 401 });
};

const requireShopAdminAuth = async (request, env) => {
  const expected = env.SHOP_ADMIN_TOKEN || env.CORUJA_CUP_ADMIN_TOKEN || "";
  if (!expected) throw Object.assign(new Error("SHOP_ADMIN_TOKEN ainda nao esta configurado."), { statusCode: 503 });
  if (!(await isSafeEqual(adminSecret(request), expected))) throw Object.assign(new Error("Unauthorized."), { statusCode: 401 });
};

const requireRetryAuth = async (request, env) => {
  const expectedAdmin = env.SHOP_ADMIN_TOKEN || env.CORUJA_CUP_ADMIN_TOKEN || "";
  const adminOk = expectedAdmin && await isSafeEqual(adminSecret(request), expectedAdmin);
  const deliveryOk = env.SHOP_DELIVERY_SECRET && await isSafeEqual(deliverySecret(request), env.SHOP_DELIVERY_SECRET);
  if (!adminOk && !deliveryOk) throw Object.assign(new Error("Unauthorized."), { statusCode: 401 });
};

const requireReferralAuth = async (request, env) => {
  const expected = env.SHOP_REFERRAL_SECRET || env.SHOP_DELIVERY_SECRET || "";
  if (!expected) throw Object.assign(new Error("SHOP_REFERRAL_SECRET ainda nao esta configurado."), { statusCode: 503 });
  if (!(await isSafeEqual(referralSecret(request), expected))) throw Object.assign(new Error("Unauthorized."), { statusCode: 401 });
};

const mercadoPagoFetch = async (env, path, options = {}) => {
  if (!env.MERCADOPAGO_ACCESS_TOKEN) throw Object.assign(new Error("Mercado Pago ainda nao esta configurado."), { statusCode: 503 });
  const response = await fetch(`https://api.mercadopago.com${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${env.MERCADOPAGO_ACCESS_TOKEN}`,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  const text = await response.text();
  const body = text ? JSON.parse(text) : {};
  if (!response.ok) throw Object.assign(new Error(body.message || "Erro na API do Mercado Pago."), { statusCode: response.status >= 500 ? 502 : 400 });
  return body;
};

const validateMinecraftProfile = async (nick) => {
  const response = await fetch(`https://api.mojang.com/users/profiles/minecraft/${encodeURIComponent(nick)}`, {
    headers: { Accept: "application/json" },
  });
  if (response.status === 404) throw Object.assign(new Error("Esse nick nao existe em uma conta Minecraft original."), { statusCode: 400 });
  if (!response.ok) return { id: "", name: nick };
  const profile = await response.json();
  if (!profile?.id || !profile?.name) throw Object.assign(new Error("A Mojang nao retornou um perfil valido para esse nick."), { statusCode: 400 });
  return { id: normalizeMinecraftUuid(profile.id), name: sanitizeMinecraftNick(profile.name) };
};

const ensureShopMembershipsTable = async (env) => {
  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS shop_memberships (
      environment TEXT NOT NULL,
      minecraft_uuid TEXT NOT NULL,
      minecraft_nick TEXT NOT NULL,
      tier TEXT NOT NULL,
      status TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      discount_percent INTEGER NOT NULL DEFAULT 0,
      claim_chunks INTEGER NOT NULL DEFAULT 0,
      shiny_eggs INTEGER NOT NULL DEFAULT 0,
      last_order_id TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (environment, minecraft_uuid)
    )
  `).run();
};

const getActiveMembership = async (env, minecraftUuid) => {
  if (!minecraftUuid) return null;
  await ensureShopMembershipsTable(env);
  const row = await env.DB.prepare(`
    SELECT * FROM shop_memberships
    WHERE environment = ? AND minecraft_uuid = ? AND status = ? AND expires_at > ?
  `).bind(getEnvironment(env), minecraftUuid, "active", new Date().toISOString()).first();
  return row || null;
};

const upsertMembership = async ({ env, order, product }) => {
  const membershipProduct = product.type === "combo"
    ? getProduct(order.paymentValidation?.combo?.membershipSku)
    : product;
  if (membershipProduct?.type !== "membership") return null;
  await ensureShopMembershipsTable(env);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + Number(membershipProduct.membershipDays || 31) * 86400000).toISOString();
  const updatedAt = now.toISOString();
  await env.DB.prepare(`
    INSERT INTO shop_memberships (environment, minecraft_uuid, minecraft_nick, tier, status, expires_at, discount_percent, claim_chunks, shiny_eggs, last_order_id, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(environment, minecraft_uuid) DO UPDATE SET
      minecraft_nick = excluded.minecraft_nick,
      tier = excluded.tier,
      status = excluded.status,
      expires_at = excluded.expires_at,
      discount_percent = excluded.discount_percent,
      claim_chunks = excluded.claim_chunks,
      shiny_eggs = excluded.shiny_eggs,
      last_order_id = excluded.last_order_id,
      updated_at = excluded.updated_at
  `).bind(
    getEnvironment(env),
    order.minecraftUuid || "",
    order.minecraftNick,
    membershipProduct.membershipTier,
    "active",
    expiresAt,
    Number(membershipProduct.discountPercent || 0),
    Number(membershipProduct.claimChunks || 0),
    Number(membershipProduct.shinyEggs || 0),
    order.id,
    updatedAt,
    updatedAt,
  ).run();
  return { tier: membershipProduct.membershipTier, expiresAt };
};

const referralRewardPercent = (env) => Math.max(1, Math.min(Number(env.SHOP_REFERRAL_REWARD_PERCENT || 10), 30));

const referralMaxDiscountPercent = (env) => Math.max(1, Math.min(Number(env.SHOP_REFERRAL_MAX_DISCOUNT_PERCENT || 30), 80));

const referralCreditDays = (env) => Math.max(1, Math.min(Number(env.SHOP_REFERRAL_CREDIT_DAYS || 30), 365));

const referralClaimWindowHours = (env) => Math.max(1, Math.min(Number(env.SHOP_REFERRAL_WINDOW_HOURS || 24), 720));

const normalizeReferralCode = (value) => sanitizeText(value, 40).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 24);

const referralCodeFromProfile = (minecraftNick, minecraftUuid) => {
  const base = normalizeReferralCode(minecraftNick);
  if (base.length >= 3) return base;
  return `CORUJA${sanitizeText(minecraftUuid, 8).toUpperCase()}`;
};

const ensureReferralTables = async (env) => {
  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS shop_referral_codes (
      environment TEXT NOT NULL,
      code TEXT NOT NULL,
      referrer_minecraft_uuid TEXT NOT NULL,
      referrer_minecraft_nick TEXT NOT NULL,
      status TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (environment, code)
    )
  `).run();
  await env.DB.prepare(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_shop_referral_codes_referrer
    ON shop_referral_codes (environment, referrer_minecraft_uuid)
  `).run();
  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS shop_referral_uses (
      environment TEXT NOT NULL,
      referred_minecraft_uuid TEXT NOT NULL,
      referred_minecraft_nick TEXT NOT NULL,
      referrer_minecraft_uuid TEXT NOT NULL,
      referrer_minecraft_nick TEXT NOT NULL,
      code TEXT NOT NULL,
      status TEXT NOT NULL,
      first_seen_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      PRIMARY KEY (environment, referred_minecraft_uuid)
    )
  `).run();
  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS shop_referral_credits (
      id TEXT PRIMARY KEY,
      environment TEXT NOT NULL,
      referrer_minecraft_uuid TEXT NOT NULL,
      referrer_minecraft_nick TEXT NOT NULL,
      referred_minecraft_uuid TEXT NOT NULL,
      referred_minecraft_nick TEXT NOT NULL,
      referral_code TEXT NOT NULL,
      discount_percent INTEGER NOT NULL,
      status TEXT NOT NULL,
      order_id TEXT NOT NULL DEFAULT '',
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      used_at TEXT NOT NULL DEFAULT ''
    )
  `).run();
  await env.DB.prepare(`
    CREATE INDEX IF NOT EXISTS idx_shop_referral_credits_referrer
    ON shop_referral_credits (environment, referrer_minecraft_uuid, status, expires_at)
  `).run();
};

const getOrCreateReferralCode = async ({ env, minecraftUuid, minecraftNick }) => {
  const cleanUuid = normalizeMinecraftUuid(minecraftUuid);
  const cleanNick = sanitizeMinecraftNick(minecraftNick);
  if (!cleanUuid || !cleanNick) throw Object.assign(new Error("Perfil de indicacao invalido."), { statusCode: 400 });

  await ensureReferralTables(env);
  const environment = getEnvironment(env);
  const existing = await env.DB.prepare(`
    SELECT * FROM shop_referral_codes
    WHERE environment = ? AND referrer_minecraft_uuid = ? AND status = ?
  `).bind(environment, cleanUuid, "active").first();
  if (existing) return existing;

  const now = new Date().toISOString();
  const baseCode = referralCodeFromProfile(cleanNick, cleanUuid);
  let code = baseCode;
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const taken = await env.DB.prepare("SELECT referrer_minecraft_uuid FROM shop_referral_codes WHERE environment = ? AND code = ?")
      .bind(environment, code)
      .first();
    if (!taken || taken.referrer_minecraft_uuid === cleanUuid) break;
    code = `${baseCode}${cleanUuid.slice(attempt, attempt + 4).toUpperCase()}`.slice(0, 24);
  }

  await env.DB.prepare(`
    INSERT INTO shop_referral_codes (environment, code, referrer_minecraft_uuid, referrer_minecraft_nick, status, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(environment, referrer_minecraft_uuid) DO UPDATE SET
      referrer_minecraft_nick = excluded.referrer_minecraft_nick,
      status = excluded.status,
      updated_at = excluded.updated_at
  `).bind(environment, code, cleanUuid, cleanNick, "active", now, now).run();

  return env.DB.prepare("SELECT * FROM shop_referral_codes WHERE environment = ? AND referrer_minecraft_uuid = ?")
    .bind(environment, cleanUuid)
    .first();
};

const getActiveReferralDiscount = async (env, minecraftUuid) => {
  const cleanUuid = normalizeMinecraftUuid(minecraftUuid);
  if (!cleanUuid) return { discountPercent: 0, credits: [] };
  await ensureReferralTables(env);
  const rows = await env.DB.prepare(`
    SELECT * FROM shop_referral_credits
    WHERE environment = ? AND referrer_minecraft_uuid = ? AND status = ? AND expires_at > ?
    ORDER BY created_at ASC
  `).bind(getEnvironment(env), cleanUuid, "active", new Date().toISOString()).all();
  const maxPercent = referralMaxDiscountPercent(env);
  const credits = [];
  let discountPercent = 0;
  for (const credit of rows.results || []) {
    if (discountPercent >= maxPercent) break;
    const creditPercent = Math.max(0, Number(credit.discount_percent || 0));
    const usablePercent = Math.min(creditPercent, maxPercent - discountPercent);
    if (!usablePercent) continue;
    credits.push({
      id: credit.id,
      code: credit.referral_code,
      referredMinecraftNick: credit.referred_minecraft_nick,
      discountPercent: usablePercent,
      expiresAt: credit.expires_at,
    });
    discountPercent += usablePercent;
  }
  return { discountPercent, credits };
};

const consumeReferralCreditsForOrder = async ({ env, order }) => {
  const creditIds = Array.isArray(order.paymentValidation?.referralCreditIds) ? order.paymentValidation.referralCreditIds : [];
  if (!creditIds.length) return 0;
  await ensureReferralTables(env);
  const now = new Date().toISOString();
  let used = 0;
  for (const creditId of creditIds) {
    const result = await env.DB.prepare(`
      UPDATE shop_referral_credits
      SET status = ?, order_id = ?, used_at = ?
      WHERE environment = ? AND id = ? AND referrer_minecraft_uuid = ? AND status = ?
    `).bind("used", order.id, now, getEnvironment(env), sanitizeText(creditId, 80), order.minecraftUuid || "", "active").run();
    used += Number(result.meta?.changes || 0);
  }
  return used;
};

const handleReferralCode = async (request, env) => {
  await requireReferralAuth(request, env);
  const payload = await parseBody(request);
  const code = await getOrCreateReferralCode({
    env,
    minecraftUuid: payload.minecraftUuid,
    minecraftNick: payload.minecraftNick,
  });
  const discount = await getActiveReferralDiscount(env, payload.minecraftUuid);
  return {
    ok: true,
    code: code.code,
    minecraftNick: code.referrer_minecraft_nick,
    activeDiscountPercent: discount.discountPercent,
    activeCredits: discount.credits.length,
    maxDiscountPercent: referralMaxDiscountPercent(env),
  };
};

const handleReferralClaim = async (request, env) => {
  await requireReferralAuth(request, env);
  const payload = await parseBody(request);
  const code = normalizeReferralCode(payload.code);
  const referredUuid = normalizeMinecraftUuid(payload.referredMinecraftUuid || payload.minecraftUuid);
  const referredNick = sanitizeMinecraftNick(payload.referredMinecraftNick || payload.minecraftNick);
  const firstSeenAt = sanitizeText(payload.firstSeenAt, 40) || new Date().toISOString();

  if (!code) throw Object.assign(new Error("Codigo de indicacao invalido."), { statusCode: 400 });
  if (!referredUuid || !referredNick) throw Object.assign(new Error("Player indicado invalido."), { statusCode: 400 });

  await ensureReferralTables(env);
  const environment = getEnvironment(env);
  const referral = await env.DB.prepare(`
    SELECT * FROM shop_referral_codes
    WHERE environment = ? AND code = ? AND status = ?
  `).bind(environment, code, "active").first();
  if (!referral) throw Object.assign(new Error("Codigo de indicacao nao encontrado."), { statusCode: 404 });
  if (referral.referrer_minecraft_uuid === referredUuid) throw Object.assign(new Error("Voce nao pode usar seu proprio codigo de indicacao."), { statusCode: 400 });

  const previousUse = await env.DB.prepare("SELECT * FROM shop_referral_uses WHERE environment = ? AND referred_minecraft_uuid = ?")
    .bind(environment, referredUuid)
    .first();
  if (previousUse) throw Object.assign(new Error("Esse player ja usou uma indicacao."), { statusCode: 409 });

  const firstSeenMs = Date.parse(firstSeenAt);
  if (Number.isFinite(firstSeenMs)) {
    const maxAgeMs = referralClaimWindowHours(env) * 60 * 60 * 1000;
    if (Date.now() - firstSeenMs > maxAgeMs) {
      throw Object.assign(new Error("A janela para registrar indicacao desse player expirou."), { statusCode: 400 });
    }
  }

  const now = new Date().toISOString();
  const expiresAt = new Date(Date.now() + referralCreditDays(env) * 86400000).toISOString();
  const discountPercent = referralRewardPercent(env);
  await env.DB.prepare(`
    INSERT INTO shop_referral_uses (environment, referred_minecraft_uuid, referred_minecraft_nick, referrer_minecraft_uuid, referrer_minecraft_nick, code, status, first_seen_at, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(environment, referredUuid, referredNick, referral.referrer_minecraft_uuid, referral.referrer_minecraft_nick, code, "accepted", firstSeenAt, now).run();
  await env.DB.prepare(`
    INSERT INTO shop_referral_credits (id, environment, referrer_minecraft_uuid, referrer_minecraft_nick, referred_minecraft_uuid, referred_minecraft_nick, referral_code, discount_percent, status, expires_at, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(crypto.randomUUID(), environment, referral.referrer_minecraft_uuid, referral.referrer_minecraft_nick, referredUuid, referredNick, code, discountPercent, "active", expiresAt, now).run();

  const referredCode = await getOrCreateReferralCode({ env, minecraftUuid: referredUuid, minecraftNick: referredNick });
  const activeDiscount = await getActiveReferralDiscount(env, referral.referrer_minecraft_uuid);
  return {
    ok: true,
    code,
    referrerMinecraftNick: referral.referrer_minecraft_nick,
    referredMinecraftNick: referredNick,
    rewardDiscountPercent: discountPercent,
    referrerActiveDiscountPercent: activeDiscount.discountPercent,
    maxDiscountPercent: referralMaxDiscountPercent(env),
    expiresAt,
    referredCode: referredCode.code,
  };
};

const toOrderRow = ({ env, order }) => [
  order.id,
  getEnvironment(env),
  order.status,
  order.sku,
  order.productTitle,
  order.amount,
  order.currency,
  order.cobbleDollars,
  order.minecraftNick,
  order.minecraftUuid || "",
  order.discordName || "",
  order.mercadoPagoPreferenceId || "",
  order.mercadoPagoPaymentId || "",
  order.lastPaymentStatus || "",
  order.paidAt || "",
  order.archivedAt || "",
  order.archiveReason || "",
  JSON.stringify(order.paymentValidation || null),
  JSON.stringify(order.requester || null),
  order.createdAt,
  order.updatedAt,
];

const orderFromRow = (row) => row && ({
  id: row.id,
  status: row.status,
  sku: row.sku,
  productTitle: row.product_title,
  amount: row.amount,
  currency: row.currency,
  cobbleDollars: row.cobble_dollars,
  minecraftNick: row.minecraft_nick,
  minecraftUuid: row.minecraft_uuid || "",
  discordName: row.discord_name || "",
  mercadoPagoPreferenceId: row.mercado_pago_preference_id || "",
  mercadoPagoPaymentId: row.mercado_pago_payment_id || "",
  lastPaymentStatus: row.last_payment_status || "",
  paidAt: row.paid_at || "",
  archivedAt: row.archived_at || "",
  archiveReason: row.archive_reason || "",
  paymentValidation: jsonParse(row.payment_validation, null),
  requester: jsonParse(row.requester, null),
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const deliveryFromRow = (row) => row && ({
  id: row.id,
  orderId: row.order_id,
  status: row.status,
  sku: row.sku,
  minecraftNick: row.minecraft_nick,
  cobbleDollars: row.cobble_dollars,
  command: row.command,
  paymentId: row.payment_id || "",
  createdAt: row.created_at,
  claimedAt: row.claimed_at || "",
  workerId: row.worker_id || "",
  deliveredAt: row.delivered_at || "",
  deliveryLog: row.delivery_log || "",
});

const createOrder = async ({ env, request, payload }) => {
  const product = getProduct(payload.sku);
  if (!product) throw Object.assign(new Error("Produto invalido."), { statusCode: 400 });
  if (product.type === "explorer_kit" || product.sku === "mundo_toca_download") {
    throw Object.assign(new Error("Esse beneficio nao esta mais disponivel para novos pedidos."), { statusCode: 409 });
  }
  const combo = product.type === "combo" ? calculateCombo(payload.items, products) : null;
  const quantity = parseCheckoutQuantity(payload.quantity, product);
  const cleanNick = sanitizeMinecraftNick(payload.minecraftNick);
  if (!cleanNick) throw Object.assign(new Error("Nick do Minecraft invalido."), { statusCode: 400 });
  const profile = await validateMinecraftProfile(cleanNick);
  if (product.type === "opac_forceload" || combo?.hasChunkLoader) {
    if (!/^[a-f0-9]{32}$/.test(profile.id)) {
      throw Object.assign(new Error("Nao foi possivel confirmar sua conta Minecraft. Tente novamente mais tarde."), { statusCode: 503 });
    }
    await env.DB.prepare(`CREATE UNIQUE INDEX IF NOT EXISTS shop_one_chunk_loader_per_player
      ON shop_orders (environment, minecraft_uuid, sku) WHERE sku = 'chunk_loader_1'`).run();
    await env.DB.prepare(`CREATE UNIQUE INDEX IF NOT EXISTS shop_one_chunk_loader_across_combos
      ON shop_orders (environment, minecraft_uuid)
      WHERE sku = 'chunk_loader_1' OR (sku = 'combo_personalizado' AND json_extract(payment_validation, '$.combo.hasChunkLoader') = 1)`).run();
    const existing = await env.DB.prepare(`SELECT * FROM shop_orders WHERE environment = ? AND minecraft_uuid = ?
      AND (sku = 'chunk_loader_1' OR (sku = 'combo_personalizado' AND json_extract(payment_validation, '$.combo.hasChunkLoader') = 1))`)
      .bind(getEnvironment(env), profile.id).first();
    if (existing) {
      if (existing.sku === product.sku && product.type !== "combo" && existing.status === "checkout_created" && existing.mercado_pago_preference_id && !existing.paid_at) {
        return { ...orderFromRow(existing), reuseCheckout: true };
      }
      throw Object.assign(new Error("Chunk Loader limitado a 1 por jogador. Voce ja possui uma compra ou pedido desse produto. Precisa de ajuda? Entre no Discord."), { statusCode: 409 });
    }
  }
  const now = new Date().toISOString();
  const activeMembership = product.type === "membership" || combo?.membershipSku ? null : await getActiveMembership(env, profile.id);
  const referralDiscount = await getActiveReferralDiscount(env, profile.id);
  const membershipDiscountPercent = Number(activeMembership?.discount_percent || 0);
  const discountPercent = Math.min(referralMaxDiscountPercent(env), (combo?.comboDiscountPercent || 0) + membershipDiscountPercent + referralDiscount.discountPercent);
  const discountSources = [
    combo?.comboDiscountPercent > 0 ? "combo" : "",
    membershipDiscountPercent > 0 ? "active_membership" : "",
    referralDiscount.discountPercent > 0 ? "referral_credits" : "",
  ].filter(Boolean);
  const originalAmount = combo ? combo.subtotal : roundMoney(product.amount * quantity);
  const totalAmount = discountPercent > 0 ? roundMoney(originalAmount * (1 - discountPercent / 100)) : originalAmount;
  const totalCobbleDollars = combo ? combo.cobbleDollars : (product.cobbleDollars || 0) * quantity;
  const totalClaimChunks = combo ? combo.claimChunks : (product.claimChunks || 0) * quantity;
  const order = {
    id: crypto.randomUUID(),
    status: "created",
    sku: product.sku,
    productTitle: combo ? `Combo: ${combo.items.map((item) => `${products[item.sku].title}${item.quantity > 1 ? ` x${item.quantity}` : ""}`).join(" + ")}` : quantity > 1 ? `${product.title} x${quantity}` : product.title,
    amount: totalAmount,
    currency: product.currency,
    cobbleDollars: totalCobbleDollars,
    minecraftNick: profile.name || cleanNick,
    minecraftUuid: profile.id,
    discordName: sanitizeText(payload.discordName, 80),
    paymentValidation: {
      quantity,
      unitAmount: product.amount,
      unitCobbleDollars: product.cobbleDollars || 0,
      unitClaimChunks: product.claimChunks || 0,
      claimChunks: totalClaimChunks,
      shinyEggs: combo ? combo.shinyEggs : (product.shinyEggs || 0) * quantity,
      membershipTier: combo?.membershipSku ? products[combo.membershipSku].membershipTier : product.membershipTier || "",
      membershipDays: combo?.membershipSku ? products[combo.membershipSku].membershipDays : product.membershipDays || 0,
      combo,
      originalAmount,
      discountPercent,
      membershipDiscountPercent,
      referralDiscountPercent: referralDiscount.discountPercent,
      referralCreditIds: referralDiscount.credits.map((credit) => credit.id),
      referralCredits: referralDiscount.credits,
      discountSource: discountSources.join("+"),
      membershipExpiresAt: activeMembership?.expires_at || "",
    },
    createdAt: now,
    updatedAt: now,
    requester: {
      ip: sanitizeText(request.headers.get("cf-connecting-ip"), 180),
      userAgent: sanitizeText(request.headers.get("user-agent"), 220),
    },
  };
  try {
    await env.DB.prepare(`INSERT INTO shop_orders (id, environment, status, sku, product_title, amount, currency, cobble_dollars, minecraft_nick, minecraft_uuid, discord_name, mercado_pago_preference_id, mercado_pago_payment_id, last_payment_status, paid_at, archived_at, archive_reason, payment_validation, requester, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(...toOrderRow({ env, order }))
    .run();
  } catch (error) {
    if ((product.type === "opac_forceload" || combo?.hasChunkLoader) && /unique constraint/i.test(error.message)) {
      throw Object.assign(new Error("Ja existe um pedido de Chunk Loader para sua conta. Tente novamente para retomar o pagamento."), { statusCode: 409 });
    }
    throw error;
  }
  return order;
};

const getOrder = async (env, orderId) => {
  const row = await env.DB.prepare("SELECT * FROM shop_orders WHERE environment = ? AND id = ?")
    .bind(getEnvironment(env), orderId)
    .first();
  if (!row) throw Object.assign(new Error("Pedido nao encontrado."), { statusCode: 404 });
  return orderFromRow(row);
};

const updateOrder = async (env, orderId, patch) => {
  const current = await getOrder(env, orderId);
  const next = { ...current, ...patch, updatedAt: new Date().toISOString() };
  await env.DB.prepare(`UPDATE shop_orders SET status = ?, product_title = ?, amount = ?, currency = ?, cobble_dollars = ?, minecraft_nick = ?, minecraft_uuid = ?, discord_name = ?, mercado_pago_preference_id = ?, mercado_pago_payment_id = ?, last_payment_status = ?, paid_at = ?, archived_at = ?, archive_reason = ?, payment_validation = ?, requester = ?, updated_at = ? WHERE environment = ? AND id = ?`)
    .bind(next.status, next.productTitle, next.amount, next.currency, next.cobbleDollars, next.minecraftNick, next.minecraftUuid || "", next.discordName || "", next.mercadoPagoPreferenceId || "", next.mercadoPagoPaymentId || "", next.lastPaymentStatus || "", next.paidAt || "", next.archivedAt || "", next.archiveReason || "", JSON.stringify(next.paymentValidation || null), JSON.stringify(next.requester || null), next.updatedAt, getEnvironment(env), orderId)
    .run();
  return next;
};

const createPreference = async ({ env, request, order }) => {
  const product = getProduct(order.sku);
  const quantity = getOrderQuantity(order, product);
  const claimChunks = getOrderClaimChunks(order, product);
  const productDescription = product.type === "opac_forceload"
    ? `1 chunk de 16 x 16 blocos carregado enquanto ${order.minecraftNick} estiver online. Limite de 1 por jogador, valido na temporada atual. Ativacao em chunk proprio claimado pelo mapa.`
    : product.type === "opac_claim_bonus"
    ? `Claims de chunks para ${order.minecraftNick} na Toca da Coruja`
    : product.type === "membership"
      ? `${product.title}: CobbleDollars, Claims extras, ovos shiny random e cargo especial para ${order.minecraftNick}`
    : product.type === "combo"
      ? `Combo personalizado para ${order.minecraftNick}: ${order.paymentValidation.combo.items.length} beneficios, com desconto progressivo.`
      : product.type === "manual_fulfillment"
      ? `${product.title}: pedido personalizado combinado por conversa com o Motta`
      : product.type === "explorer_kit"
        ? `${product.title}: armadura e ferramentas para ${order.minecraftNick} na Toca da Coruja`
        : `CobbleDollars para ${order.minecraftNick} na Toca da Coruja`;
  const siteUrl = sanitizeText(env.SITE_URL, 180).replace(/\/+$/, "") || "https://mottameister.xyz";
  const apiUrl = sanitizeText(env.API_URL, 180).replace(/\/+$/, "") || new URL(request.url).origin;
  return mercadoPagoFetch(env, "/checkout/preferences", {
    method: "POST",
    body: JSON.stringify({
      external_reference: order.id,
      notification_url: `${apiUrl}/api/shop/webhook/mercadopago`,
      back_urls: {
        success: `${siteUrl}/?shop=success&order=${encodeURIComponent(order.id)}`,
        failure: `${siteUrl}/?shop=failure&order=${encodeURIComponent(order.id)}`,
        pending: `${siteUrl}/?shop=pending&order=${encodeURIComponent(order.id)}`,
      },
      auto_return: "approved",
      metadata: {
        order_id: order.id,
        sku: order.sku,
        product_type: product.type,
        minecraft_nick: order.minecraftNick,
        cobbledollars: order.cobbleDollars,
        claim_chunks: claimChunks,
        shiny_eggs: Number(product.shinyEggs || 0) * quantity,
        membership_tier: product.membershipTier || "",
        membership_days: product.membershipDays || 0,
        discount_percent: Number(order.paymentValidation?.discountPercent || 0),
        referral_discount_percent: Number(order.paymentValidation?.referralDiscountPercent || 0),
        membership_discount_percent: Number(order.paymentValidation?.membershipDiscountPercent || 0),
        quantity,
        unit_amount: product.amount,
      },
      items: [{
        id: product.sku,
        title: product.title,
        description: productDescription,
        quantity,
        unit_price: roundMoney(order.amount / quantity),
        currency_id: product.currency,
      }],
      payer: { name: order.minecraftNick },
    }),
  });
};

const paymentExternalReference = (payment) => sanitizeText(payment.external_reference || payment.metadata?.order_id || "", 100);

const paymentBelongsToOrder = ({ order, payment }) => paymentExternalReference(payment) === order.id;

const createDeliveryIfNeeded = async ({ env, order, payment }) => {
  const product = getProduct(order.sku);
  if (product.type === "manual_fulfillment" || (product.type === "combo" && !order.paymentValidation?.combo?.hasAutomaticItems)) return null;

  const existing = await env.DB.prepare("SELECT * FROM shop_deliveries WHERE environment = ? AND order_id = ?")
    .bind(getEnvironment(env), order.id)
    .first();
  if (existing) return deliveryFromRow(existing);
  const delivery = {
    id: order.id,
    orderId: order.id,
    status: "paid_pending_delivery",
    sku: order.sku,
    minecraftNick: order.minecraftNick,
    cobbleDollars: order.cobbleDollars || 0,
    command: await getOrderDeliveryCommand(env, order, product),
    paymentId: String(payment.id || order.mercadoPagoPaymentId || ""),
    createdAt: new Date().toISOString(),
  };
  await env.DB.prepare(`INSERT INTO shop_deliveries (id, environment, order_id, status, sku, minecraft_nick, cobble_dollars, command, payment_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(delivery.id, getEnvironment(env), delivery.orderId, delivery.status, delivery.sku, delivery.minecraftNick, delivery.cobbleDollars, delivery.command, delivery.paymentId, delivery.createdAt)
    .run();
  return delivery;
};

const applyApprovedPayment = async ({ env, order, payment }) => {
  const product = getProduct(order.sku);
  const paidAmount = roundMoney(payment.transaction_amount);
  const isApproved = payment.status === "approved";
  const belongsToOrder = paymentBelongsToOrder({ order, payment });
  const hasExpectedAmount = paidAmount === roundMoney(order.amount);
  const hasExpectedCurrency = payment.currency_id === product.currency;

  if (!belongsToOrder) {
    const nextOrder = await updateOrder(env, order.id, {
      status: "payment_reference_mismatch",
      paymentValidation: {
        paymentId: String(payment.id || ""),
        paymentExternalReference: paymentExternalReference(payment),
        expectedOrderId: order.id,
      },
    });
    return { order: nextOrder, delivery: null, delivered: false, validation: nextOrder.paymentValidation };
  }

  await updateOrder(env, order.id, {
    mercadoPagoPaymentId: String(payment.id || order.mercadoPagoPaymentId || ""),
    lastPaymentStatus: payment.status || null,
  });

  if (!isApproved || !hasExpectedAmount || !hasExpectedCurrency) {
    const nextOrder = await updateOrder(env, order.id, {
      status: isApproved ? "payment_review_required" : `payment_${payment.status || "unknown"}`,
      paymentValidation: {
        paidAmount,
        expectedAmount: order.amount,
        quantity: getOrderQuantity(order, product),
        currency: payment.currency_id,
        expectedCurrency: product.currency,
      },
    });
    return { order: nextOrder, delivery: null, delivered: false, validation: nextOrder.paymentValidation };
  }

  const paidOrder = await updateOrder(env, order.id, {
    status: product.type === "manual_fulfillment" || (product.type === "combo" && !order.paymentValidation?.combo?.hasAutomaticItems) ? "paid_manual_fulfillment" : "paid_pending_delivery",
    mercadoPagoPaymentId: String(payment.id || order.mercadoPagoPaymentId || ""),
    paidAt: payment.date_approved || new Date().toISOString(),
  });
  await upsertMembership({ env, order: paidOrder, product });
  await consumeReferralCreditsForOrder({ env, order: paidOrder });
  const delivery = await createDeliveryIfNeeded({ env, order: paidOrder, payment });
  return { order: paidOrder, delivery, delivered: false, validation: null };
};

const listOrders = async (env, { includeArchived = false } = {}) => {
  const rows = await env.DB.prepare(`
    SELECT o.*, d.status AS delivery_status, d.command AS delivery_command, d.delivered_at, d.delivery_log
    FROM shop_orders o
    LEFT JOIN shop_deliveries d ON d.environment = o.environment AND d.order_id = o.id
    WHERE o.environment = ? ${includeArchived ? "" : "AND (o.archived_at IS NULL OR o.archived_at = '')"}
    ORDER BY o.created_at DESC
  `).bind(getEnvironment(env)).all();
  return (rows.results || []).map((row) => ({
    ...orderFromRow(row),
    deliveryStatus: row.delivery_status || "",
    deliveryCommand: row.delivery_command || "",
    deliveredAt: row.delivered_at || "",
    deliveryLog: row.delivery_log || "",
  }));
};

const serverGoalTargetBrl = 5500;
// First READY production deployment of the refreshed shop (Vercel, 2026-09-24).
const serverGoalStartedAt = "2026-09-24T02:37:25.738Z";

const currentSaoPauloMonthStart = () => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit",
  }).formatToParts(new Date());
  const year = Number(parts.find((part) => part.type === "year")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);
  return new Date(Date.UTC(year, month - 1, 1, 3)).toISOString();
};

const getServerGoal = async (env) => {
  const result = await env.DB.prepare(`
    SELECT COALESCE(SUM(amount), 0) AS approved_brl,
      COALESCE(SUM(CASE WHEN strftime('%s', paid_at) >= strftime('%s', ?) THEN amount ELSE 0 END), 0) AS month_brl
    FROM shop_orders
    WHERE environment = ? AND currency = 'BRL'
      AND last_payment_status = 'approved'
      AND strftime('%s', paid_at) >= strftime('%s', ?)
      AND (archived_at IS NULL OR archived_at = '')
      AND amount > 0
      AND mercado_pago_payment_id NOT LIKE 'coupon:%'
  `).bind(currentSaoPauloMonthStart(), getEnvironment(env), serverGoalStartedAt).first();
  const approvedBrl = Math.max(0, Number(result?.approved_brl || 0));
  const targetBrl = serverGoalTargetBrl;
  const monthBrl = Math.max(0, Number(result?.month_brl || 0));
  return {
    active: true,
    startedAt: serverGoalStartedAt,
    progressPercent: Math.min(100, Math.round(approvedBrl / targetBrl * 1000) / 10),
    monthContributionPercent: Math.min(100, Math.round(monthBrl / targetBrl * 1000) / 10),
    reached: approvedBrl >= targetBrl,
  };
};

const searchPaymentsByExternalReference = async (env, externalReference) => {
  const query = new URLSearchParams({ external_reference: externalReference, sort: "date_created", criteria: "desc" });
  const payload = await mercadoPagoFetch(env, `/v1/payments/search?${query.toString()}`);
  return (payload.results || []).filter((payment) => payment.external_reference === externalReference || payment.metadata?.order_id === externalReference);
};

const reconcileRecentPaidOrders = async (env) => {
  const orders = await listOrders(env);
  const candidates = orders.filter((order) => order.status === "checkout_created" && !order.mercadoPagoPaymentId).slice(0, 8);
  const synced = [];
  for (const order of candidates) {
    const payments = await searchPaymentsByExternalReference(env, order.id);
    const payment = payments.find((row) => row.status === "approved" && paymentBelongsToOrder({ order, payment: row }));
    if (!payment) continue;
    const result = await applyApprovedPayment({ env, order, payment });
    synced.push({ orderId: order.id, paymentId: String(payment.id || ""), deliveryId: result.delivery?.id || null });
  }
  return synced;
};

const pendingDeliveries = async (env) => {
  const rows = await env.DB.prepare("SELECT * FROM shop_deliveries WHERE environment = ? AND status = ? ORDER BY created_at ASC")
    .bind(getEnvironment(env), "paid_pending_delivery")
    .all();
  return (rows.results || []).map(deliveryFromRow);
};

const normalizeEntry = (entry, index) => ({
  rank: Number(entry.rank || index + 1),
  name: sanitizeText(entry.name, 32),
  amount: sanitizeText(entry.amount, 20),
});

const normalizeEntries = (entries) => (Array.isArray(entries) ? entries : [])
  .map(normalizeEntry)
  .filter((entry) => entry.rank && entry.name && entry.amount)
  .slice(0, 10);

const parseLeaderboardText = (text) => [...String(text || "").matchAll(/(\d+)\.\s+(.+?)\s+\$?\s*([\d.,]+[KMB]?)(?=\s*\d+\.|\s*->>|$)/gi)]
  .map((match) => ({
    rank: Number(match[1]),
    name: sanitizeText(match[2], 32),
    amount: sanitizeText(match[3].replace(",", ".").toUpperCase(), 20),
  }))
  .slice(0, 10);

const ensureLeaderboardSnapshotsTable = async (env) => {
  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS shop_leaderboard_snapshots (
      environment TEXT PRIMARY KEY,
      entries TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `).run();
};

const getLeaderboard = async (env, request) => {
  await ensureLeaderboardSnapshotsTable(env);
  let row = await env.DB.prepare("SELECT * FROM shop_leaderboard_snapshots WHERE environment = ?")
    .bind(getEnvironment(env))
    .first();

  if (!row) {
    row = await env.DB.prepare("SELECT * FROM shop_leaderboard WHERE environment = ?")
      .bind(getEnvironment(env))
      .first()
      .catch(() => null);
  }

  const entries = normalizeEntries(jsonParse(row?.entries, []));
  return json({
    ok: true,
    source: entries.length ? "server" : "snapshot",
    updatedAt: entries.length ? row.updated_at : null,
    entries: entries.length ? entries : fallbackLeaderboard,
  }, 200, request);
};

const handleLeaderboardPost = async (request, env) => {
  await requireDeliveryAuth(request, env);
  const payload = await parseBody(request);
  const entries = normalizeEntries(payload.entries).length ? normalizeEntries(payload.entries) : parseLeaderboardText(payload.text);
  if (!entries.length) throw Object.assign(new Error("Leaderboard vazio ou invalido."), { statusCode: 400 });
  const updatedAt = new Date().toISOString();
  const environment = getEnvironment(env);
  const entriesJson = JSON.stringify(entries);

  await ensureLeaderboardSnapshotsTable(env);
  await env.DB.prepare(`
    INSERT INTO shop_leaderboard_snapshots (environment, entries, updated_at)
    VALUES (?, ?, ?)
    ON CONFLICT(environment) DO UPDATE SET
      entries = excluded.entries,
      updated_at = excluded.updated_at
  `).bind(environment, entriesJson, updatedAt).run();

  return { ok: true, source: "server", updatedAt, entries };
};

const handleCheckout = async (request, env) => {
  const payload = await parseBody(request);
  const testCoupon = await validateTestCoupon(payload, env);
  const order = await createOrder({ env, request, payload });
  const product = getProduct(order.sku);
  if (order.reuseCheckout) {
    const preference = await mercadoPagoFetch(env, `/checkout/preferences/${encodeURIComponent(order.mercadoPagoPreferenceId)}`);
    return { ok: true, orderId: order.id, checkoutUrl: preference.init_point || preference.sandbox_init_point };
  }
  if (testCoupon) {
    const paidOrder = await updateOrder(env, order.id, {
      status: product.type === "manual_fulfillment" || (product.type === "combo" && !order.paymentValidation?.combo?.hasAutomaticItems) ? "paid_manual_fulfillment" : "paid_pending_delivery",
      amount: 0,
      mercadoPagoPaymentId: `coupon:${testCoupon}`,
      lastPaymentStatus: "coupon_test",
      paidAt: new Date().toISOString(),
      paymentValidation: {
        ...(order.paymentValidation || {}),
        source: "test_coupon",
        originalAmount: order.amount,
      },
    });
    await upsertMembership({ env, order: paidOrder, product });
    const delivery = await createDeliveryIfNeeded({
      env,
      order: paidOrder,
      payment: {
        id: `coupon:${testCoupon}`,
      },
    });
    return { ok: true, orderId: order.id, couponApplied: true, deliveryId: delivery?.id || null, status: paidOrder.status };
  }
  const preference = await createPreference({ env, request, order });
  await updateOrder(env, order.id, {
    status: "checkout_created",
    mercadoPagoPreferenceId: preference.id || null,
  });
  return { ok: true, orderId: order.id, checkoutUrl: preference.init_point || preference.sandbox_init_point };
};

const handlePending = async (request, env) => {
  const url = new URL(request.url);
  if (url.searchParams.get("leaderboard") === "1") {
    if (request.method === "GET") return getLeaderboard(env, request);
    if (request.method === "POST") {
      try {
        return json(await handleLeaderboardPost(request, env), 200, request);
      } catch (error) {
        if ((error.statusCode || 500) < 500) throw error;
        return json({ error: error.message || "Falha ao publicar leaderboard." }, 500, request);
      }
    }
  }
  if (request.method !== "GET") return json({ error: "Method not allowed." }, 405, request);
  await requireDeliveryAuth(request, env);
  let synced = [];
  let syncError = "";
  try {
    synced = await reconcileRecentPaidOrders(env);
  } catch (error) {
    syncError = error.message || "Falha ao reconciliar pagamentos recentes.";
    console.error(JSON.stringify({
      event: "shop_pending_reconcile_failed",
      error: syncError,
    }));
  }
  const deliveries = await pendingDeliveries(env);
  return json({ ok: true, synced, deliveries: deliveries.map((delivery) => ({
    id: delivery.id,
    orderId: delivery.orderId,
    sku: delivery.sku,
    minecraftNick: delivery.minecraftNick,
    cobbleDollars: delivery.cobbleDollars,
    command: delivery.command,
    createdAt: delivery.createdAt,
  })), syncError }, 200, request);
};

const verifyMercadoPagoSignature = async ({ request, env, payload }) => {
  if (!env.MERCADOPAGO_WEBHOOK_SECRET) throw Object.assign(new Error("MERCADOPAGO_WEBHOOK_SECRET ainda nao esta configurado."), { statusCode: 503 });
  const url = new URL(request.url);
  const dataId = sanitizeText(url.searchParams.get("data.id") || url.searchParams.get("id") || payload?.data?.id || payload?.id, 80).toLowerCase();
  const xSignature = request.headers.get("x-signature") || "";
  const xRequestId = request.headers.get("x-request-id") || "";
  if (!xSignature || !xRequestId || !dataId) return false;
  const parts = Object.fromEntries(xSignature.split(",").map((part) => part.split("=").map((value) => value.trim())).filter((part) => part.length === 2));
  if (!parts.ts || !parts.v1) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.MERCADOPAGO_WEBHOOK_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const manifest = `id:${dataId};request-id:${xRequestId};ts:${parts.ts};`;
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(manifest));
  const expected = [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return isSafeEqual(parts.v1, expected);
};

const handleMercadoPagoWebhook = async (request, env) => {
  const payload = await parseBody(request);
  if (!(await verifyMercadoPagoSignature({ request, env, payload }))) throw Object.assign(new Error("Invalid signature."), { statusCode: 401 });
  const url = new URL(request.url);
  const paymentId = String(url.searchParams.get("data.id") || url.searchParams.get("id") || payload?.data?.id || payload?.id || "");
  if (!paymentId) throw Object.assign(new Error("Missing payment id."), { statusCode: 400 });
  const payment = await mercadoPagoFetch(env, `/v1/payments/${encodeURIComponent(paymentId)}`);
  const orderId = String(payment.external_reference || payment.metadata?.order_id || "");
  if (!orderId) return { received: true, ignored: "missing external reference" };
  const order = await updateOrder(env, orderId, {
    mercadoPagoPaymentId: String(payment.id || paymentId),
    lastPaymentStatus: payment.status || null,
  });
  const result = await applyApprovedPayment({ env, order, payment });
  return { received: true, delivered: result.delivered, deliveryId: result.delivery?.id || null };
};

const handleClaim = async (request, env) => {
  await requireDeliveryAuth(request, env);
  const payload = await parseBody(request);
  const orderId = sanitizeText(payload.orderId, 80);
  if (!orderId) throw Object.assign(new Error("Pedido invalido."), { statusCode: 400 });
  const delivery = deliveryFromRow(await env.DB.prepare("SELECT * FROM shop_deliveries WHERE environment = ? AND order_id = ?")
    .bind(getEnvironment(env), orderId).first());
  if (!delivery) throw Object.assign(new Error("Entrega nao encontrada."), { statusCode: 404 });
  if (delivery.status !== "paid_pending_delivery") throw Object.assign(new Error("Entrega nao esta pendente."), { statusCode: 409 });
  await env.DB.prepare("UPDATE shop_deliveries SET status = ?, claimed_at = ?, worker_id = ? WHERE environment = ? AND order_id = ?")
    .bind("delivering", new Date().toISOString(), sanitizeText(payload.workerId || "coruja-shop-worker", 80), getEnvironment(env), orderId)
    .run();
  await updateOrder(env, orderId, { status: "delivering" });
  return { ok: true, delivery: { id: delivery.id, status: "delivering", command: delivery.command } };
};

const handleDelivered = async (request, env) => {
  await requireDeliveryAuth(request, env);
  const payload = await parseBody(request);
  const orderId = sanitizeText(payload.orderId, 80);
  if (!orderId) throw Object.assign(new Error("Pedido invalido."), { statusCode: 400 });
  const delivery = deliveryFromRow(await env.DB.prepare("SELECT * FROM shop_deliveries WHERE environment = ? AND order_id = ?")
    .bind(getEnvironment(env), orderId).first());
  if (!delivery) throw Object.assign(new Error("Entrega nao encontrada."), { statusCode: 404 });
  if (delivery.status === "delivered") return { ok: true, delivery: { id: delivery.id, status: delivery.status, deliveredAt: delivery.deliveredAt } };
  if (delivery.status !== "delivering") throw Object.assign(new Error("Entrega precisa estar em processamento antes de ser concluida."), { statusCode: 409 });
  const deliveredAt = new Date().toISOString();
  await env.DB.prepare("UPDATE shop_deliveries SET status = ?, delivered_at = ?, delivery_log = ? WHERE environment = ? AND order_id = ?")
    .bind("delivered", deliveredAt, sanitizeText(payload.deliveryLog, 500), getEnvironment(env), orderId)
    .run();
  const order = await getOrder(env, orderId);
  await updateOrder(env, orderId, { status: order.paymentValidation?.combo?.hasManualItems ? "paid_manual_fulfillment" : "delivered" });
  return { ok: true, delivery: { id: delivery.id, status: "delivered", deliveredAt } };
};

const handleFailed = async (request, env) => {
  await requireDeliveryAuth(request, env);
  const payload = await parseBody(request);
  const orderId = sanitizeText(payload.orderId, 80);
  if (!orderId) throw Object.assign(new Error("Pedido invalido."), { statusCode: 400 });
  const delivery = deliveryFromRow(await env.DB.prepare("SELECT * FROM shop_deliveries WHERE environment = ? AND order_id = ?")
    .bind(getEnvironment(env), orderId).first());
  if (!delivery) throw Object.assign(new Error("Entrega nao encontrada."), { statusCode: 404 });
  if (delivery.status === "delivered") return { ok: true, delivery: { id: delivery.id, status: delivery.status } };
  const deliveryLog = sanitizeText(payload.deliveryLog || "Falha ao executar entrega.", 500);
  await env.DB.prepare("UPDATE shop_deliveries SET status = ?, delivery_log = ? WHERE environment = ? AND order_id = ?")
    .bind("delivery_failed", deliveryLog, getEnvironment(env), orderId)
    .run();
  await updateOrder(env, orderId, { status: "delivery_failed" });
  return { ok: true, delivery: { id: delivery.id, status: "delivery_failed" } };
};

const handleRetryDelivery = async (request, env) => {
  const payload = await parseBody(request);
  if (payload.force) {
    await requireShopAdminAuth(request, env);
  } else {
    await requireRetryAuth(request, env);
  }
  const orderId = sanitizeText(payload.orderId, 80);
  if (!orderId) throw Object.assign(new Error("Pedido invalido."), { statusCode: 400 });
  const delivery = deliveryFromRow(await env.DB.prepare("SELECT * FROM shop_deliveries WHERE environment = ? AND order_id = ?")
    .bind(getEnvironment(env), orderId).first());
  if (!delivery) throw Object.assign(new Error("Entrega nao encontrada."), { statusCode: 404 });
  if (delivery.status === "delivered" && !payload.force) throw Object.assign(new Error("Entrega ja foi concluida."), { statusCode: 409 });
  await env.DB.prepare("UPDATE shop_deliveries SET status = ?, claimed_at = ?, worker_id = ?, delivered_at = ?, delivery_log = ? WHERE environment = ? AND order_id = ?")
    .bind("paid_pending_delivery", "", "", "", sanitizeText(payload.reason || "retry requested", 500), getEnvironment(env), orderId)
    .run();
  await updateOrder(env, orderId, { status: "paid_pending_delivery" });
  return { ok: true, delivery: { id: delivery.id, status: "paid_pending_delivery" } };
};

const handleSyncPayment = async (request, env) => {
  await requireShopAdminAuth(request, env);
  const payload = await parseBody(request);
  const orderId = sanitizeText(payload.orderId, 80);
  if (!orderId) throw Object.assign(new Error("Pedido invalido."), { statusCode: 400 });
  const order = await getOrder(env, orderId);
  const payments = await searchPaymentsByExternalReference(env, order.id);
  const payment = payments.find((row) => row.status === "approved" && paymentBelongsToOrder({ order, payment: row }));
  if (!payment) return json({ ok: false, synced: false, error: "Nenhum pagamento encontrado no Mercado Pago para esse pedido." }, 404, request);
  const result = await applyApprovedPayment({ env, order, payment });
  return json({ ok: true, synced: true, paymentId: String(payment.id || ""), paymentStatus: payment.status || "", deliveryId: result.delivery?.id || null, orderStatus: result.order.status, validation: result.validation }, 200, request);
};

const handleArchiveTests = async (request, env) => {
  await requireShopAdminAuth(request, env);
  const payload = await parseBody(request);
  const keepOrderIds = new Set((Array.isArray(payload.keepOrderIds) ? payload.keepOrderIds : []).map((value) => sanitizeText(value, 80)).filter(Boolean));
  const keepNicks = new Set((Array.isArray(payload.keepMinecraftNicks) ? payload.keepMinecraftNicks : []).map(sanitizeMinecraftNick).filter(Boolean));
  const orders = await listOrders(env, { includeArchived: true });
  const archived = [];
  for (const order of orders) {
    if (order.archivedAt || keepOrderIds.has(order.id) || keepNicks.has(order.minecraftNick)) continue;
    if (order.mercadoPagoPaymentId || order.paidAt) continue;
    if (!["created", "checkout_created"].includes(order.status)) continue;
    const next = await updateOrder(env, order.id, { archivedAt: new Date().toISOString(), archiveReason: sanitizeText(payload.reason || "production table cleanup", 120) });
    archived.push(next);
  }
  return { ok: true, archivedCount: archived.length, archivedOrderIds: archived.map((order) => order.id) };
};

const referrerHost = (value) => {
  try {
    return sanitizeText(new URL(String(value || "")).hostname, 120);
  } catch {
    return "";
  }
};

const visitorHash = async (request, env) => {
  const salt = env.CLICK_ANALYTICS_SALT || env.SHOP_ADMIN_TOKEN || "mottameister-click-analytics";
  const raw = `${salt}|${request.headers.get("cf-connecting-ip") || ""}|${request.headers.get("user-agent") || ""}`;
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
  return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, "0")).join("").slice(0, 24);
};

const handleAnalytics = async (request, env) => {
  if (request.method === "POST") {
    const payload = await parseBody(request);
    const href = sanitizeText(payload.href, 500);
    const source = sanitizeText(payload.source, 80);
    if (!href && !source) throw Object.assign(new Error("Clique invalido."), { statusCode: 400 });
    await env.DB.prepare(`INSERT INTO click_events (id, href, path, label, source, language, theme, referrer_host, country, visitor, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .bind(crypto.randomUUID(), href, sanitizeText(payload.path, 160), sanitizeText(payload.label, 140), source, sanitizeText(payload.language, 16), sanitizeText(payload.theme, 16), referrerHost(request.headers.get("referer") || request.headers.get("referrer")), sanitizeText(request.headers.get("cf-ipcountry"), 8), await visitorHash(request, env), new Date().toISOString())
      .run();
    return { ok: true };
  }

  if (request.method === "GET") {
    await requireShopAdminAuth(request, env);
    const days = Math.max(1, Math.min(Number(new URL(request.url).searchParams.get("days") || 30), 90));
    const startsAt = new Date(Date.now() - days * 86400000).toISOString();
    const rows = await env.DB.prepare("SELECT * FROM click_events WHERE created_at >= ? ORDER BY created_at DESC").bind(startsAt).all();
    const filtered = rows.results || [];
    const byHref = new Map();
    const byPath = new Map();
    const visitors = new Set();
    for (const row of filtered) {
      visitors.add(row.visitor);
      byHref.set(row.href || row.source || "unknown", (byHref.get(row.href || row.source || "unknown") || 0) + 1);
      byPath.set(row.path || "/", (byPath.get(row.path || "/") || 0) + 1);
    }
    const top = (map) => [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, 25).map(([key, count]) => ({ key, count }));
    return { ok: true, days, totalClicks: filtered.length, uniqueVisitors: visitors.size, topLinks: top(byHref), topPages: top(byPath), recent: filtered.slice(0, 50) };
  }

  throw Object.assign(new Error("Method not allowed."), { statusCode: 405 });
};

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(request) });

    const url = new URL(request.url);
    try {
      if (url.pathname.startsWith('/api/fila-3d/camera/live/')) return await handlePrintLive(request, env);
      if (url.pathname === '/api/fila-3d/camera') return await handlePrintCamera(request, env);
      if (url.pathname === '/api/fila-3d' || url.pathname.startsWith('/api/fila-3d/')) return await handlePrintQueue(request, env);
      if (url.pathname === "/health") return json({ ok: true, service: "mottameister-services-api" }, 200, request);
      if (url.pathname === "/api/shop/checkout" && request.method === "POST") return json(await handleCheckout(request, env), 200, request);
      if (url.pathname === "/api/shop/referrals/code" && request.method === "POST") return json(await handleReferralCode(request, env), 200, request);
      if (url.pathname === "/api/shop/referrals/claim" && request.method === "POST") return json(await handleReferralClaim(request, env), 200, request);
      if (url.pathname === "/api/shop/pending") return await handlePending(request, env);
      if (url.pathname === "/api/shop/webhook/mercadopago" && request.method === "POST") return json(await handleMercadoPagoWebhook(request, env), 200, request);
      if (url.pathname === "/api/shop/orders" && request.method === "GET") {
        await requireShopAdminAuth(request, env);
        return json({ ok: true, orders: await listOrders(env, { includeArchived: url.searchParams.get("archived") === "1" }) }, 200, request);
      }
      if (url.pathname === "/api/shop/server-goal" && request.method === "GET") {
        return json(await getServerGoal(env), 200, request);
      }
      if (url.pathname === "/api/shop/claim" && request.method === "POST") return json(await handleClaim(request, env), 200, request);
      if (url.pathname === "/api/shop/delivered" && request.method === "POST") return json(await handleDelivered(request, env), 200, request);
      if (url.pathname === "/api/shop/failed" && request.method === "POST") return json(await handleFailed(request, env), 200, request);
      if (url.pathname === "/api/shop/retry-delivery" && request.method === "POST") return json(await handleRetryDelivery(request, env), 200, request);
      if (url.pathname === "/api/shop/sync-payment" && request.method === "POST") return handleSyncPayment(request, env);
      if (url.pathname === "/api/shop/archive-tests" && request.method === "POST") return json(await handleArchiveTests(request, env), 200, request);
      if (url.pathname === "/api/analytics/home") {
        if (request.method === "GET") {
          await requireShopAdminAuth(request, env);
          return json(await report(env.DB, url.searchParams), 200, request);
        }
        if (request.method === "POST") {
          if (!allowedOrigins.has(request.headers.get("origin"))) return json({error:"Forbidden"}, 403, request);
          if (Number(request.headers.get("content-length")) > 1024) return json({error:"Too large"}, 413, request);
          return json(await record(env.DB, await parseBody(request)), 200, request);
        }
      }
      if (url.pathname === "/api/analytics/click") return json(await handleAnalytics(request, env), 200, request);
      return json({ error: "Not found." }, 404, request);
    } catch (error) {
      return errorResponse(error, request);
    }
  },
};
