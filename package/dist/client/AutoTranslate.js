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

// src/fields/localized-field/AutoTranslate/AutoTranslate.tsx
var AutoTranslate_exports = {};
__export(AutoTranslate_exports, {
  default: () => AutoTranslate_default
});
module.exports = __toCommonJS(AutoTranslate_exports);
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
var AutoTranslate = ({
  query,
  srcLocale,
  targetLocale,
  onAutoTranslateCompleted
}) => {
  const { t } = useTranslation("general");
  const [loading, setLoading] = React.useState(false);
  const run = React.useCallback(async () => {
    const apiBase = getApiBase();
    if (!apiBase) return;
    setLoading(true);
    try {
      const res = await fetch(`${apiBase}/localization/autotranslate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ src: srcLocale, target: targetLocale, query })
      });
      if (!res.ok) {
        const msg = `HTTP ${res.status}`;
        console.error("[AutoTranslate] error:", msg);
        if (typeof window !== "undefined") alert(`${t("autoTranslationError")}: ${msg}`);
        return;
      }
      const data = await res.json();
      if (data.success && typeof data.result === "string") {
        if (typeof window !== "undefined") alert(t("autoTranslationSuccess"));
        onAutoTranslateCompleted(data.result);
      } else {
        const msg = data?.error ?? "Unknown error";
        console.error("[AutoTranslate] error:", msg);
        if (typeof window !== "undefined") alert(`${t("autoTranslationError")}: ${msg}`);
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      console.error("[AutoTranslate] exception:", msg);
      if (typeof window !== "undefined") alert(`${t("autoTranslationError")}: ${msg}`);
    } finally {
      setLoading(false);
    }
  }, [query, srcLocale, targetLocale, onAutoTranslateCompleted, t]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Button, { disabled: loading, onClick: run, children: loading ? t("processing") : t("autotranslate") });
};
var AutoTranslate_default = AutoTranslate;
