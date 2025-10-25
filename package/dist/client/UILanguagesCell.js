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

// src/fields/ui-languages/UILanguagesCell.tsx
var UILanguagesCell_exports = {};
__export(UILanguagesCell_exports, {
  default: () => UILanguagesCell_default
});
module.exports = __toCommonJS(UILanguagesCell_exports);
var React = __toESM(require("react"));
var import_ui = require("@payloadcms/ui");
var import_jsx_runtime = require("react/jsx-runtime");
function getLocalization() {
  if (typeof window === "undefined") return void 0;
  const w = window;
  return w?.payload?.config?.localization;
}
var UILanguagesCell = () => {
  const { code: currentLocale } = (0, import_ui.useLocale)();
  const localization = getLocalization();
  if (!localization?.locales?.length) return null;
  const locales = localization.locales.map((l) => l?.code).filter((c) => typeof c === "string" && c.length > 0);
  const otherLocales = locales.filter((l) => l !== currentLocale);
  const baseSearch = React.useMemo(() => {
    if (typeof window === "undefined") return "";
    const params = new URLSearchParams(window.location.search);
    return params;
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pills", children: otherLocales.map((locale) => {
    const params = new URLSearchParams(baseSearch.toString());
    params.set("locale", locale);
    const search = `?${params.toString()}`;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "a",
      {
        className: "pill pill--style-light pill--has-action",
        href: search,
        children: locale
      },
      locale
    );
  }) });
};
var UILanguagesCell_default = UILanguagesCell;
