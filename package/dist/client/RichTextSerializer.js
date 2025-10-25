"use strict";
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

// src/fields/localized-field/RichTextSerializer.tsx
var RichTextSerializer_exports = {};
__export(RichTextSerializer_exports, {
  default: () => RichTextSerializer_default
});
module.exports = __toCommonJS(RichTextSerializer_exports);
var import_react = require("react");

// src/utils/index.ts
var slateNodesToHTML = (value) => {
  try {
    if (!Array.isArray(value)) return "";
    const escape = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const textFrom = (node) => {
      if (!node) return "";
      if (typeof node.text === "string") return escape(node.text);
      if (Array.isArray(node.children)) return node.children.map(textFrom).join("");
      return "";
    };
    return value.map((node) => {
      const tag = node.type === "h1" ? "h1" : node.type === "h2" ? "h2" : node.type === "h3" ? "h3" : node.type === "blockquote" ? "blockquote" : "p";
      return `<${tag}>${textFrom(node)}</${tag}>`;
    }).join("");
  } catch {
    return "";
  }
};

// src/fields/localized-field/RichTextSerializer.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var RichTextSerializer = ({ value }) => {
  const html = (0, import_react.useMemo)(() => {
    try {
      if (!value) return "";
      return slateNodesToHTML(value) ?? "";
    } catch {
      return "";
    }
  }, [value]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "wysiwyg", dangerouslySetInnerHTML: { __html: html } });
};
var RichTextSerializer_default = RichTextSerializer;
