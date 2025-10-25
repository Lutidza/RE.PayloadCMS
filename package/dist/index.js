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

// src/index.ts
var src_exports = {};
__export(src_exports, {
  default: () => src_default,
  localization: () => localization
});
module.exports = __toCommonJS(src_exports);

// src/utils/index.ts
var objectKeys = (obj) => Object.keys(obj);
var deepMerge = (target, source) => {
  if (target === source) {
    return target;
  }
  const out = Array.isArray(target) ? [...target] : { ...target };
  if (Array.isArray(source)) {
    return [...source];
  }
  if (source && typeof source === "object") {
    for (const [k, v] of Object.entries(source)) {
      const cur = out[k];
      if (Array.isArray(v)) {
        ;
        out[k] = [...v];
      } else if (v && typeof v === "object") {
        const curObj = cur && typeof cur === "object" && !Array.isArray(cur) ? cur : {};
        out[k] = deepMerge(curObj, v);
      } else {
        ;
        out[k] = v;
      }
    }
    return out;
  }
  return source;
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

// src/options.ts
var options = {
  autoTranslationAdapter: void 0
};

// src/translations.ts
var translations = {
  en: {
    localizedField: {
      changeLocalization: "Change localization",
      saveDocument: "Save document to enable localizations",
      referenceLanguage: "Reference language {{locale}}"
    },
    field: {
      uiLanguages: "Languages"
    },
    general: {
      autoTranslationSuccess: "Translation generated successfully",
      autoTranslationError: "There was an error while generating the translation",
      save: "Save",
      saveDraft: "Save draft",
      publishChanges: "Publish changes",
      autotranslate: "Autotranslate"
    }
  },
  ru: {
    localizedField: {
      changeLocalization: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043B\u043E\u043A\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044E",
      saveDocument: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442, \u0447\u0442\u043E\u0431\u044B \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043B\u043E\u043A\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438",
      referenceLanguage: "\u042F\u0437\u044B\u043A-\u0440\u0435\u0444\u0435\u0440\u0435\u043D\u0441 {{locale}}"
    },
    field: {
      uiLanguages: "\u042F\u0437\u044B\u043A\u0438"
    },
    general: {
      autoTranslationSuccess: "\u041F\u0435\u0440\u0435\u0432\u043E\u0434 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u043D",
      autoTranslationError: "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438 \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u0430",
      save: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
      saveDraft: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A",
      publishChanges: "\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F",
      autotranslate: "\u0410\u0432\u0442\u043E\u043F\u0435\u0440\u0435\u0432\u043E\u0434"
    }
  },
  it: {
    localizedField: {
      changeLocalization: "Modifica localizzazione",
      saveDocument: "Salva il documento per abilitare le localizzazioni",
      referenceLanguage: "Lingua di riferimento {{locale}}"
    },
    field: {
      uiLanguages: "Lingue"
    },
    general: {
      autoTranslationSuccess: "Traduzione generata con successo",
      autoTranslationError: "Errore durante la generazione della traduzione",
      save: "Salva",
      saveDraft: "Salva bozza",
      publishChanges: "Pubblica modifiche",
      autotranslate: "Traduci automaticamente"
    }
  }
};

// src/api/autoTranslate.handler.ts
async function autoTranslateHandler(req, res) {
  try {
    const adapter = options.autoTranslationAdapter;
    if (!adapter) {
      res.status(400).json({
        success: false,
        error: "No auto translation adapter has been configured"
      });
      return;
    }
    const { query, src, target } = req.body ?? {};
    if (typeof query !== "string" || typeof src !== "string" || typeof target !== "string") {
      res.status(400).json({
        success: false,
        error: "Missing required fields: query, src, target"
      });
      return;
    }
    const result = await adapter.translate(src, target, query);
    res.status(200).json(result);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    res.status(500).json({ success: false, error: msg });
  }
}

// src/compat/fieldAffectsData.ts
var fieldAffectsData = (f) => {
  const t = f?.type;
  if (!t || typeof t !== "string") return false;
  if (t === "ui" || t === "row" || t === "tabs") return false;
  return "name" in f && typeof f.name === "string";
};

// src/fields/localized-field/index.ts
var path = (() => {
  try {
    const mod = require("path");
    return mod;
  } catch {
    return {
      join: (...parts) => parts.join("/"),
      normalize: (p) => p
    };
  }
})();
var runtimeDir = typeof __dirname !== "undefined" ? __dirname : typeof process !== "undefined" ? process.cwd() : "";
var CLIENT_FIELD_PATH = path.join(runtimeDir, "client/LocalizedField.js");
var CLIENT_UI_LANG_FIELD_PATH = path.join(runtimeDir, "client/UILanguagesField.js");
var CLIENT_UI_LANG_CELL_PATH = path.join(runtimeDir, "client/UILanguagesCell.js");
var NON_LOCALIZABLE_SIMPLE_TYPES = /* @__PURE__ */ new Set(["ui"]);
function isAlreadyWrapped(field) {
  const comp = field?.admin?.components?.Field;
  return typeof comp === "string" && path.normalize(comp) === path.normalize(CLIENT_FIELD_PATH);
}
var localizedField = (options2) => {
  if (isAlreadyWrapped(options2)) return options2;
  const base = {
    localized: true,
    admin: {
      components: {
        Field: CLIENT_FIELD_PATH
      }
    }
  };
  return deepMerge(base, options2);
};
function isDisabledLocalizedField(field) {
  const admin = field?.admin;
  return Boolean(admin?.readOnly || admin?.hidden || admin?.disabled);
}
function isEnabledLocalizedField(field) {
  return field?.localized === true && !isDisabledLocalizedField(field);
}
var withLocalized = (config, first = true) => {
  if (Array.isArray(config?.fields)) {
    ;
    config.fields = config.fields.map((item) => {
      if (item && typeof item === "object" && !Array.isArray(item)) {
        if (item.type === "ui") return item;
        if (fieldAffectsData(item) && isEnabledLocalizedField(item)) {
          return localizedField(item);
        }
        return withLocalized(item, false);
      }
      return item;
    });
  }
  objectKeys(config).forEach((key) => {
    if (key === "fields") return;
    const value = config[key];
    if (!value || typeof value !== "object") return;
    if (value.type && NON_LOCALIZABLE_SIMPLE_TYPES.has(value.type)) {
      return;
    }
    const f = value;
    if (fieldAffectsData(f) && isEnabledLocalizedField(f)) {
      ;
      config[key] = localizedField(f);
    } else {
      ;
      config[key] = withLocalized(value, false);
    }
  });
  if (first && Array.isArray(config.fields)) {
    let hasLocalized = false;
    eachDataField(
      config.fields,
      (f) => {
        if (f && typeof f === "object" && fieldAffectsData(f) && isEnabledLocalizedField(f)) {
          hasLocalized = true;
          return true;
        }
        return false;
      }
    );
    const alreadyHasUi = config.fields.some(
      (x) => x?.type === "ui" && x?.name === "uiLanguages"
    );
    if (hasLocalized && !alreadyHasUi) {
      ;
      config.fields.unshift({
        name: "uiLanguages",
        type: "ui",
        admin: {
          components: {
            Field: CLIENT_UI_LANG_FIELD_PATH,
            Cell: CLIENT_UI_LANG_CELL_PATH
          }
        }
      });
    }
  }
  return config;
};
var localized_field_default = withLocalized;

// src/index.ts
var PKG = "payload-plugin-localization-v3";
var ensureArray = (x) => Array.isArray(x) ? x : x ? [x] : [];
var localization = (sourceOptions = {}) => (sourceConfig) => {
  options.autoTranslationAdapter = sourceOptions.autoTranslationAdapter;
  const resources = deepMerge(translations, sourceConfig?.i18n?.resources ?? {});
  const cfg = { ...sourceConfig };
  cfg.i18n = {
    ...cfg.i18n,
    resources
  };
  cfg.custom = {
    ...cfg.custom,
    autoTranslationEnabled: sourceOptions.autoTranslationAdapter !== void 0
  };
  if (Array.isArray(cfg.collections)) {
    cfg.collections = cfg.collections.map((c) => c?.slug !== "users" ? localized_field_default(c) : c);
  }
  if (Array.isArray(cfg.globals)) {
    cfg.globals = cfg.globals.map((g) => localized_field_default(g));
  }
  cfg.endpoints = [
    ...cfg.endpoints ?? [],
    { path: "/localization/autotranslate", method: "post", handler: autoTranslateHandler }
  ];
  const pluginImportMap = () => ({
    imports: {
      // указываем ПАКЕТНЫЕ пути — Payload / Next сам возьмёт их из node_modules
      [`${PKG}/client/UILanguagesField`]: `${PKG}/dist/client/UILanguagesField.js`,
      [`${PKG}/client/UILanguagesCell`]: `${PKG}/dist/client/UILanguagesCell.js`,
      [`${PKG}/client/LocalizedField`]: `${PKG}/dist/client/LocalizedField.js`,
      [`${PKG}/client/LocalizedFieldModal`]: `${PKG}/dist/client/LocalizedFieldModal.js`,
      [`${PKG}/client/RichTextSerializer`]: `${PKG}/dist/client/RichTextSerializer.js`,
      [`${PKG}/client/Save`]: `${PKG}/dist/client/Save.js`,
      [`${PKG}/client/SaveDraft`]: `${PKG}/dist/client/SaveDraft.js`,
      [`${PKG}/client/Publish`]: `${PKG}/dist/client/Publish.js`,
      [`${PKG}/client/AutoTranslate`]: `${PKG}/dist/client/AutoTranslate.js`
    }
  });
  cfg.admin = {
    ...cfg.admin ?? {},
    importMap: {
      ...cfg.admin?.importMap ?? {},
      generators: [...ensureArray(cfg.admin?.importMap?.generators), pluginImportMap]
    }
    // при желании позже добавим css через cfg.admin.css (смотри комментарий ниже)
  };
  return cfg;
};
var src_default = localization;
module.exports = localization;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  localization
});
