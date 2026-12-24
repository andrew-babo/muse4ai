import type { Catalog } from "../index";
import api from "./api";
import employee from "./employee";
import main from "./main";
import shared from "./shared";
import staffUi from "./staffUi";
import ui from "./ui";
import updates from "./updates";
import apiJa from "./ja/api";
import employeeJa from "./ja/employee";
import mainJa from "./ja/main";
import sharedJa from "./ja/shared";
import staffUiJa from "./ja/staffUi";
import uiJa from "./ja/ui";
import updatesJa from "./ja/updates";
import apiAr from "./ar/api";
import employeeAr from "./ar/employee";
import mainAr from "./ar/main";
import sharedAr from "./ar/shared";
import staffUiAr from "./ar/staffUi";
import uiAr from "./ar/ui";
import updatesAr from "./ar/updates";
import apiZh from "./zh/api";
import employeeZh from "./zh/employee";
import mainZh from "./zh/main";
import sharedZh from "./zh/shared";
import staffUiZh from "./zh/staffUi";
import uiZh from "./zh/ui";
import updatesZh from "./zh/updates";

// English, Simplified Chinese, Japanese and Arabic for every Vietnamese UI text, split by where the text lives (renderer, main
// process, shared rules, agent API). A key may appear in more than one part only with the same translation
// (checked by test/i18n-catalog.test.ts).
export const CATALOG_PARTS: Record<string, Catalog> = { shared, main, api, ui, updates, employee, staffUi };
export const CATALOG: Catalog = Object.assign(Object.create(null) as Catalog, shared, main, api, ui, updates, employee, staffUi);
export const CATALOG_ZH_PARTS: Record<string, Catalog> = {
  shared: sharedZh,
  main: mainZh,
  api: apiZh,
  ui: uiZh,
  updates: updatesZh,
  employee: employeeZh,
  staffUi: staffUiZh,
};
export const CATALOG_ZH: Catalog = Object.assign(
  Object.create(null) as Catalog,
  sharedZh,
  mainZh,
  apiZh,
  uiZh,
  updatesZh,
  employeeZh,
  staffUiZh,
);
export const CATALOG_JA_PARTS: Record<string, Catalog> = {
  shared: sharedJa,
  main: mainJa,
  api: apiJa,
  ui: uiJa,
  updates: updatesJa,
  employee: employeeJa,
  staffUi: staffUiJa,
};
export const CATALOG_JA: Catalog = Object.assign(Object.create(null) as Catalog, sharedJa, mainJa, apiJa, uiJa, updatesJa, employeeJa, staffUiJa);
export const CATALOG_AR_PARTS: Record<string, Catalog> = {
  shared: sharedAr,
  main: mainAr,
  api: apiAr,
  ui: uiAr,
  updates: updatesAr,
  employee: employeeAr,
  staffUi: staffUiAr,
};
export const CATALOG_AR: Catalog = Object.assign(Object.create(null) as Catalog, sharedAr, mainAr, apiAr, uiAr, updatesAr, employeeAr, staffUiAr);
