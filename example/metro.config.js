const { makeMetroConfig } = require("@rnx-kit/metro-config");
module.exports = makeMetroConfig({
  // Metro 0.88 (React Native 0.89) names its empty module `metro:runtime/...`.
  // With no watch folders, @rnx-kit/metro-config watches that path's dirname,
  // which is not a real directory, and Metro refuses to start.
  watchFolders: [__dirname],
  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: false,
      },
    }),
  },
});
