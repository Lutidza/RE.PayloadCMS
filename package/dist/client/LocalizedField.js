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

// src/client/LocalizedField.tsx
var LocalizedField_exports = {};
__export(LocalizedField_exports, {
  default: () => LocalizedField_default
});
module.exports = __toCommonJS(LocalizedField_exports);
var React = __toESM(require("react"));
var import_ui2 = require("@payloadcms/ui");

// src/client/LocalizedFieldModal.tsx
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

// src/client/LocalizedField.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var LocalizedField = (props) => {
  const { useTranslation } = require("react-i18next");
  const { t } = useTranslation("localizedField");
  const { code: locale } = (0, import_ui2.useLocale)();
  const documentInfo = (0, import_ui2.useDocumentInfo)();
  const { schema, width } = React.useMemo(() => {
    const s = { ...props };
    const admin = { ...s.admin || {} };
    const w = admin.width;
    delete admin.condition;
    delete admin.width;
    s.admin = { ...admin, components: {} };
    return { schema: s, width: w };
  }, [props]);
  const fieldTypesRegistry = schema.fieldTypes ?? {};
  const FieldComponent = fieldTypesRegistry[schema.type];
  const [open, setOpen] = React.useState(false);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "field-group", style: width ? { width } : void 0, children: [
    FieldComponent ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(FieldComponent, { ...schema }) : null,
    documentInfo?.id ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "localized-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        import_ui2.Button,
        {
          className: "btn--localize",
          buttonStyle: "none",
          type: "button",
          onClick: () => setOpen(true),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "localized-field__locale", children: locale }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "btn__label", style: { display: "inline-flex", gap: 6, alignItems: "center" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M7.961 7.5h1.303l2.47 6.5h-1.349l-.538-1.5h-2.438l-.535 1.5h-1.392l2.479-6.5zm1.517 3.965l-.857-2.451-.851 2.451h1.708zm8.092-1.402c.062-.243.1-.426.135-.605l-1.1-.214-.109.5c-.371-.054-.767-.061-1.166-.021.009-.268.025-.531.049-.784h1.229v-1.042h-1.081c.054-.265.099-.424.144-.575l-1.074-.322c-.079.263-.145.521-.211.897h-1.226v1.042h1.092c-.028.337-.046.686-.051 1.038-1.207.443-1.719 1.288-1.719 2.054 0 .904.714 1.7 1.842 1.598 1.401-.128 2.337-1.186 2.885-2.487.567.327.805.876.591 1.385-.197.471-.78.919-1.892.896v1.121c1.234.019 2.448-.45 2.925-1.583.465-1.108-.066-2.318-1.263-2.898zm-1.446.766c-.175.387-.404.771-.697 1.075-.045-.323-.076-.676-.093-1.054.268-.035.537-.041.79-.021zm-1.894.362c.03.473.084.909.158 1.298-.997.183-1.037-.801-.158-1.298zm-2.23-8.191c5.514 0 10 3.592 10 8.007 0 4.917-5.145 7.961-9.91 7.961-1.937 0-3.384-.397-4.394-.644-1 .613-1.594 1.037-4.272 1.82.535-1.373.722-2.748.601-4.265-.837-1-2.025-2.4-2.025-4.872 0-4.415 4.486-8.007 10-8.007zm0-2c-6.338 0-12 4.226-12 10.007 0 2.05.739 4.063 2.047 5.625.055 1.83-1.023 4.456-1.993 6.368 2.602-.47 6.301-1.508 7.978-2.536 1.417.345 2.774.503 4.059.503 7.083 0 11.91-4.837 11.91-9.961-.001-5.811-5.702-10.006-12.001-10.006z" }) }),
              t("changeLocalization")
            ] })
          ]
        }
      ),
      open && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "localized-field__modal", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          LocalizedFieldModal_default,
          {
            ...schema,
            modalId: `${locale}-localized-field-${schema.path || ""}`
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { display: "flex", justifyContent: "flex-end", marginTop: 8 }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_ui2.Button, { type: "button", buttonStyle: "secondary", onClick: () => setOpen(false), children: "Close" }) })
      ] })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "localized-field", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_ui2.Button, { className: "btn--localize btn--disabled", buttonStyle: "none", type: "button", disabled: true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "localized-field__locale", children: locale }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "btn__label", children: t("saveDocument") })
    ] }) })
  ] });
};
var LocalizedField_default = LocalizedField;
