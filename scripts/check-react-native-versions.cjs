const assert = require("node:assert/strict");
const library = require("../package.json").devDependencies;
const exampleManifest = require("../example/package.json");
const example = {
	...exampleManifest.dependencies,
	...exampleManifest.devDependencies,
};

for (const name of [
	"react",
	"react-native",
	"@react-native/babel-preset",
	"@types/react",
]) {
	assert(
		library[name] && library[name] === example[name],
		`Keep ${name} aligned in the library and example (${library[name]} vs ${example[name]}).`,
	);
}

for (const name of [
	"@react-native/babel-preset",
	"@react-native/community-cli-plugin",
	"@react-native/metro-config",
	"@react-native/typescript-config",
]) {
	assert.equal(
		example[name],
		example["react-native"],
		`Match ${name} to the example's React Native version.`,
	);
}

assert.equal(example["react-test-renderer"], example.react);
for (const platform of ["android", "ios"]) {
	const name = `@react-native-community/cli-platform-${platform}`;
	assert.equal(
		example[name],
		example["@react-native-community/cli"],
		`Match ${name} to the example's Community CLI version.`,
	);
}
