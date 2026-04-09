"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("🚀 FILE STARTED");
const vscode_json_languageservice_1 = require("vscode-json-languageservice");
const vscode_languageserver_textdocument_1 = require("vscode-languageserver-textdocument");
const ls = (0, vscode_json_languageservice_1.getLanguageService)({});
const schema = {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    $id: "test://schema.json",
    $dynamicAnchor: "node",
    type: "object",
    required: ["value"],
    properties: {
        value: { type: "number" },
        child: {
            $dynamicRef: "#node"
        }
    }
};
const json = `{
  "value": 1,
  "child": {
    "child": {
      "value": "wrong-type"
    }
  }
}`;
const document = vscode_languageserver_textdocument_1.TextDocument.create("test://test.json", "json", 1, json);
const jsonDoc = ls.parseJSONDocument(document);
ls.configure({
    schemas: [
        {
            uri: "test://schema.json",
            fileMatch: ["test://test.json"],
            schema: schema
        }
    ]
});
const result = await ls.doValidation(document, jsonDoc);
console.log("\n===== VALIDATION RESULT =====");
if (result.length === 0) {
    console.log("❌ NO ERRORS → $dynamicRef is NOT working (BUG CONFIRMED)");
}
else {
    console.log("✅ Errors found:");
    console.log(JSON.stringify(result, null, 2));
}
console.log("================================\n");
//# sourceMappingURL=test.js.map