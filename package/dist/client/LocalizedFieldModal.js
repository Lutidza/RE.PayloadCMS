"use strict";
"use client";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/LocalizedFieldModal.tsx
var LocalizedFieldModal_exports = {};
__export(LocalizedFieldModal_exports, {
  default: () => LocalizedFieldModal_default
});
module.exports = __toCommonJS(LocalizedFieldModal_exports);
var import_ui = require("@payloadcms/ui");
var import_jsx_runtime = require("react/jsx-runtime");
var LocalizedFieldModal = (props) => {
  const { modalId } = props;
  const { code: currentLocale } = (0, import_ui.useLocale)();
  const fieldPath = props?.path;
  const fieldType = props?.type;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      id: modalId,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": `${modalId}-title`,
      style: {
        border: "1px solid var(--theme-elevation-150)",
        borderRadius: 8,
        padding: 16,
        background: "var(--theme-elevation-0)"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { id: `${modalId}-title`, style: { margin: 0, marginBottom: 8 }, children: "Localization" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { style: { marginTop: 0, marginBottom: 12, opacity: 0.85 }, children: [
          "Current locale: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: currentLocale })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 12, opacity: 0.8 }, children: [
          fieldPath && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { opacity: 0.7 }, children: "Path: " }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: fieldPath })
          ] }),
          fieldType && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { opacity: 0.7 }, children: "Type: " }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: fieldType })
          ] })
        ] })
      ]
    }
  );
};
var LocalizedFieldModal_default = LocalizedFieldModal;
