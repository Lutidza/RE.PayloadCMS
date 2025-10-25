"use strict";
"use client";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/fields/ui-languages/UILanguagesField.tsx
var UILanguagesField_exports = {};
__export(UILanguagesField_exports, {
  default: () => UILanguagesField_default
});
module.exports = __toCommonJS(UILanguagesField_exports);
var React = __toESM(require("react"));
var import_ui = require("@payloadcms/ui");

// src/utils/index.ts
var getPathValue = (path, obj) => {
  const parts = Array.isArray(path) ? path : path.split(".").filter(Boolean);
  let cur = obj;
  for (const p of parts) {
    if (cur == null || typeof cur !== "object") return void 0;
    cur = cur[p];
  }
  return cur;
};
var eachDataField = (fields, cb, basePaths = [], parent) => {
  for (const fieldAny of fields || []) {
    const field = fieldAny ?? {};
    const t = field.type;
    if (t === "row" || t === "collapsible") {
      const inner = field.fields || [];
      eachDataField(inner, cb, basePaths, field);
      continue;
    }
    if (t === "tabs") {
      const tabs = field.tabs || [];
      for (const tab of tabs) {
        const inner = tab.fields || [];
        eachDataField(inner, cb, basePaths, field);
      }
      continue;
    }
    if (t === "array") {
      const stop = cb(field, basePaths, parent);
      if (!stop) {
        const inner = field.fields || [];
        const name = field.name || "";
        eachDataField(inner, cb, name ? [...basePaths, name] : basePaths, field);
      }
      continue;
    }
    if (t === "blocks") {
      const stop = cb(field, basePaths, parent);
      if (!stop) {
        const blocks = field.blocks || [];
        const name = field.name || "";
        for (const block of blocks) {
          const inner = block.fields || [];
          eachDataField(inner, cb, name ? [...basePaths, name] : basePaths, field);
        }
      }
      continue;
    }
    if (t === "ui") continue;
    cb(field, basePaths, parent);
  }
};

// src/fields/ui-languages/UILanguagesField.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function getApiBase() {
  if (typeof window !== "undefined") {
    const w = window;
    const api = w?.payload?.config?.routes?.api;
    if (typeof api === "string" && api.length > 0) return api;
  }
  return "/api";
}
function getLocalization() {
  if (typeof window === "undefined") return void 0;
  const w = window;
  return w?.payload?.config?.localization;
}
var UILanguagesField = () => {
  const { code: currentLocale } = (0, import_ui.useLocale)();
  const doc = (0, import_ui.useDocumentInfo)();
  const { id } = doc;
  const localization = getLocalization();
  const locales = React.useMemo(
    () => (localization?.locales ?? []).map((x) => x?.code).filter((c) => typeof c === "string" && c.length > 0),
    [localization]
  );
  const otherLocales = React.useMemo(
    () => locales.filter((l) => l !== currentLocale),
    [locales, currentLocale]
  );
  const [stats, setStats] = React.useState();
  React.useEffect(() => {
    const apiBase = getApiBase();
    const getDoc = async () => {
      try {
        if (!id) return void 0;
        const collectionSlug = typeof doc?.collection === "string" ? doc.collection : doc?.collection?.slug;
        const globalSlug = typeof doc?.global === "string" ? doc.global : doc?.global?.slug;
        const container = (typeof doc?.collection === "object" ? doc.collection : typeof doc?.global === "object" ? doc.global : void 0) ?? {};
        const origin = typeof window !== "undefined" ? window.location.origin : "";
        const search = "?depth=0&locale=*&draft=true";
        let url = "";
        if (collectionSlug) url = `${origin}${apiBase}/${encodeURIComponent(collectionSlug)}/${encodeURIComponent(id)}${search}`;
        else if (globalSlug) url = `${origin}${apiBase}/globals/${encodeURIComponent(globalSlug)}${search}`;
        if (!url) return void 0;
        const res = await fetch(url, { headers: { "Content-Type": "application/json" } });
        if (!res.ok) return void 0;
        const documentJSON = await res.json();
        const next = {
          counts: Object.fromEntries(locales.map((l) => [l, 0])),
          total: 0
        };
        const values = [];
        const fields = container?.fields ?? [];
        eachDataField(
          fields,
          (field, paths, parent) => {
            const key = field.name || "";
            const nextPaths = key ? [...paths, key] : [...paths];
            if (field.type === "blocks") return;
            const isLocalized = Boolean(field.localized);
            const parentIsSlugContainer = Boolean(parent && parent["slug"]);
            if (isLocalized && !parentIsSlugContainer) {
              const value = getPathValue(nextPaths, documentJSON);
              locales.filter((l) => Boolean(value && value[l] != null)).forEach((l) => {
                next.counts[l] = (next.counts[l] ?? 0) + 1;
              });
              values.push(value);
            }
          },
          [],
          void 0
        );
        next.total = values.filter(Boolean).length;
        if (next.total > 0) setStats(next);
        return documentJSON;
      } catch {
        return void 0;
      }
    };
    void getDoc();
  }, [id, doc, locales]);
  if (!localization) return null;
  const baseSearch = React.useMemo(() => {
    if (typeof window === "undefined") return new URLSearchParams();
    return new URLSearchParams(window.location.search);
  }, []);
  const percentStyle = (p) => ({ ["--percent"]: p });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ui-languages", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ui-languages__head", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "span",
      {
        className: "btn",
        title: stats ? `${Math.floor(stats.counts[currentLocale] / stats.total * 100)}%` : void 0,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "btn__label", children: currentLocale }),
          stats && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "stats", style: percentStyle(stats.counts[currentLocale] / stats.total) })
        ]
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ui-languages__locales", children: otherLocales.map((locale) => {
      const params = new URLSearchParams(baseSearch.toString());
      params.set("locale", locale);
      const search = `?${params.toString()}`;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "a",
        {
          className: "btn btn--other",
          href: search,
          title: stats ? `${Math.floor(stats.counts[locale] / stats.total * 100)}%` : void 0,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "btn__label", children: locale }),
            stats && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "stats", style: percentStyle(stats.counts[locale] / stats.total) })
          ]
        },
        locale
      );
    }) })
  ] });
};
var UILanguagesField_default = UILanguagesField;
