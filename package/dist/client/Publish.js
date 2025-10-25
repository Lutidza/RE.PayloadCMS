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

// src/fields/localized-field/Publish/Publish.tsx
var Publish_exports = {};
__export(Publish_exports, {
  default: () => Publish_default
});
module.exports = __toCommonJS(Publish_exports);
var React = __toESM(require("react"));
var import_ui = require("@payloadcms/ui");
var import_jsx_runtime = require("react/jsx-runtime");
var { useTranslation } = require("react-i18next");
function getApiBase() {
  if (typeof window !== "undefined") {
    const w = window;
    const api = w?.payload?.config?.routes?.api;
    if (typeof api === "string" && api.length > 0) return api;
  }
  return "/api";
}
var Publish = () => {
  const info = (0, import_ui.useDocumentInfo)();
  const { t } = useTranslation("general");
  const [loading, setLoading] = React.useState(false);
  const totalUnpublished = React.useMemo(() => {
    const drafts = info?.unpublishedVersions?.totalDocs ?? info?.versions?.unpublished?.totalDocs ?? 0;
    return typeof drafts === "number" ? drafts : 0;
  }, [info]);
  const status = info?._status ?? (info?.publishedDoc ? "published" : void 0);
  const hasPublishedDoc = status === "published";
  const canPublish = !loading && (totalUnpublished > 0 || !hasPublishedDoc);
  const publish = React.useCallback(async () => {
    const apiBase = getApiBase();
    if (!apiBase) return;
    const collectionSlug = info?.collectionSlug ?? info?.collection?.slug ?? info?.collection;
    const id = info?.id;
    const globalSlug = info?.globalSlug ?? info?.global?.slug ?? info?.global;
    let url = null;
    let method = "PATCH";
    if (collectionSlug && id) {
      url = `${apiBase}/${encodeURIComponent(collectionSlug)}/${encodeURIComponent(id)}`;
    } else if (globalSlug) {
      url = `${apiBase}/globals/${encodeURIComponent(globalSlug)}`;
    }
    if (!url) {
      if (typeof window !== "undefined") {
        alert(t("autoTranslationError") ?? "Unable to publish: insufficient context");
      }
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ _status: "published" })
        // cookies сессии подтянутся автоматически в админке
      });
      if (!res.ok) {
        const msg = `HTTP ${res.status}`;
        console.error("[Publish] error:", msg);
        if (typeof window !== "undefined") alert(`${t("publish") ?? "Publish"}: ${msg}`);
        return;
      }
      if (typeof window !== "undefined") {
        alert(t("published") ?? "Published");
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      console.error("[Publish] exception:", msg);
      if (typeof window !== "undefined") alert(`${t("publish") ?? "Publish"}: ${msg}`);
    } finally {
      setLoading(false);
    }
  }, [info, t]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Button, { type: "button", disabled: !canPublish, onClick: publish, children: loading ? t("processing") ?? "Processing\u2026" : t("publishChanges") ?? "Publish changes" });
};
var Publish_default = Publish;
