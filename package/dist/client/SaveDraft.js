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

// src/fields/localized-field/SaveDraft/SaveDraft.tsx
var SaveDraft_exports = {};
__export(SaveDraft_exports, {
  default: () => SaveDraft_default
});
module.exports = __toCommonJS(SaveDraft_exports);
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
function ensureHiddenInput(form, name, value) {
  let el = form.querySelector(`input[name="${CSS.escape(name)}"]`);
  if (!el) {
    el = document.createElement("input");
    el.type = "hidden";
    el.name = name;
    form.appendChild(el);
  }
  el.value = value;
  return el;
}
var SaveDraft = () => {
  const { t } = useTranslation("version");
  const { code: locale } = (0, import_ui.useLocale)();
  const doc = (0, import_ui.useDocumentInfo)();
  const [saving, setSaving] = React.useState(false);
  const onClick = React.useCallback(() => {
    if (saving) return;
    setSaving(true);
    try {
      const active = document.activeElement;
      const form = active?.closest?.("form") ?? document.querySelector("form");
      if (!form) {
        return;
      }
      const collectionSlug = typeof doc?.collection === "string" ? doc.collection : doc?.collection?.slug;
      const globalSlug = typeof doc?.global === "string" ? doc.global : doc?.global?.slug;
      const id = doc?.id;
      const base = getApiBase();
      const origin = typeof window !== "undefined" ? window.location.origin : "";
      const params = new URLSearchParams();
      params.set("draft", "true");
      params.set("depth", "0");
      params.set("fallback-locale", "null");
      if (locale) params.set("locale", String(locale));
      let action = null;
      let method = "POST";
      if (collectionSlug) {
        action = `${origin}${base}/${encodeURIComponent(collectionSlug)}${id ? `/${encodeURIComponent(id)}` : ""}?${params.toString()}`;
        if (id) method = "PATCH";
      } else if (globalSlug) {
        action = `${origin}${base}/globals/${encodeURIComponent(globalSlug)}?${params.toString()}`;
        method = "PATCH";
      }
      if (!action) return;
      const prevAction = form.getAttribute("action");
      const prevMethod = form.getAttribute("method");
      const statusInput = ensureHiddenInput(form, "_status", "draft");
      const skipValidationInput = ensureHiddenInput(form, "_payload_skipValidation", "true");
      form.setAttribute("action", action);
      form.setAttribute("method", method.toLowerCase());
      if (typeof form.requestSubmit === "function") {
        form.requestSubmit();
      } else {
        form.submit();
      }
      setTimeout(() => {
        if (prevAction === null) form.removeAttribute("action");
        else form.setAttribute("action", prevAction);
        if (prevMethod === null) form.removeAttribute("method");
        else form.setAttribute("method", prevMethod);
        statusInput.remove();
        skipValidationInput.remove();
      }, 0);
    } finally {
      setTimeout(() => setSaving(false), 300);
    }
  }, [saving, locale, doc]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_ui.Button,
    {
      className: "save-draft",
      type: "button",
      buttonStyle: "secondary",
      disabled: saving,
      onClick,
      children: saving ? t("processing") ?? "Processing\u2026" : t("saveDraft") ?? "Save draft"
    }
  );
};
var SaveDraft_default = SaveDraft;
