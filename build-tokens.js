#!/usr/bin/env node
/**
 * Reads Base.value.tokens (primitives) and inlines them into code.js.
 * Run: node build-tokens.js
 */

var fs = require("fs");
var path = require("path");

var root = __dirname;
var candidates = [
  path.join(root, "Base.value.tokens", "primitives.json"),
  path.join(root, "Base.value.tokens", "Base.value.tokens.json"),
  path.join(root, "v2.11.0_09022026", "Base.value.tokens.json"),
];

var dataPath = null;
for (var i = 0; i < candidates.length; i++) {
  if (fs.existsSync(candidates[i])) {
    dataPath = candidates[i];
    break;
  }
}

if (!dataPath) {
  console.error("No token file found. Add Base.value.tokens/primitives.json or Base.value.tokens/Base.value.tokens.json");
  process.exit(1);
}

var raw = fs.readFileSync(dataPath, "utf8");
var data;
try {
  data = JSON.parse(raw);
} catch (e) {
  console.error("Invalid JSON in", dataPath, e.message);
  process.exit(1);
}

function flattenToTokens(obj, prefix) {
  prefix = prefix ? prefix + "." : "";
  var tokens = [];
  for (var key in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
    var v = obj[key];
    if (v && typeof v === "object" && v.$value != null) {
      var hex = String(v.$value).trim();
      if (hex.indexOf("#") === 0) {
        hex = hex.slice(1);
        if (hex.length === 8) hex = hex.slice(0, 6);
        if (/^[0-9A-Fa-f]{6}$/.test(hex)) {
          tokens.push({ name: prefix + key, hex: "#" + hex });
        }
      }
    } else if (v && typeof v === "object" && !Array.isArray(v)) {
      tokens = tokens.concat(flattenToTokens(v, prefix + key));
    }
  }
  return tokens;
}

var tokens = Array.isArray(data)
  ? data
  : flattenToTokens(data, "");

if (tokens.length === 0) {
  console.error("No color tokens found in", dataPath);
  process.exit(1);
}

var codePath = path.join(root, "code.js");
var code = fs.readFileSync(codePath, "utf8");

var tokenJson = JSON.stringify(tokens, null, 2);
var lines = tokenJson.split("\n").map(function (line) {
  return "  " + line.replace(/^  /, "");
});
var tokenBlock = "var primitiveTokens = " + lines.join("\n").replace(/^  /, "") + ";\n";

var startMarker = "var primitiveTokens = [";
var start = code.indexOf(startMarker);
if (start === -1) {
  console.error("code.js: could not find 'var primitiveTokens = ['");
  process.exit(1);
}
var end = code.indexOf("];", start);
if (end === -1) {
  console.error("code.js: could not find end of primitiveTokens array");
  process.exit(1);
}
var before = code.slice(0, start);
var after = code.slice(end + 2);
var newCode = before + tokenBlock + after;

fs.writeFileSync(codePath, newCode, "utf8");
console.log("Inlined", tokens.length, "primitives from", path.basename(dataPath), "into code.js");
