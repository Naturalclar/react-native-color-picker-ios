const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const packageDir = process.argv[2];
const manifest = JSON.parse(
	fs.readFileSync(path.join(packageDir, "package.json"), "utf8"),
);

function checkFile(file) {
	const entry = fs.statSync(path.join(packageDir, file), {
		throwIfNoEntry: false,
	});
	assert(entry?.isFile(), `Missing packed file: ${file}`);
}

for (const [field, extension] of Object.entries({
	main: ".js",
	module: ".js",
	types: ".d.ts",
	"react-native": ".tsx",
	source: ".tsx",
})) {
	const entry = manifest[field];
	assert(
		typeof entry === "string" && entry,
		`Missing package.json field: ${field}`,
	);
	const file = entry.endsWith(extension) ? entry : entry + extension;
	checkFile(file);
}

for (const file of [
	`${manifest.name}.podspec`,
	"ios/ColorPicker.swift",
	"ios/ColorPickerIos.m",
	"ios/ColorPickerIos-Bridging-Header.h",
]) {
	checkFile(file);
}

console.log(`Verified packed files for ${manifest.name}@${manifest.version}`);
