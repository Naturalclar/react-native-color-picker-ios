# react-native-color-picker-ios

[![BuildStatus][build-badge]][build]
[![Version][version-badge]][package]
[![MIT License][license-badge]][license]

Use the system iOS color picker from React Native.

| Grid | Spectrum | Sliders |
| --- | --- | --- | 
| <img src="https://user-images.githubusercontent.com/6936373/95818710-758a8a80-0d5f-11eb-8e45-fb0573049c34.jpeg" width="320"/> | <img src="https://user-images.githubusercontent.com/6936373/95818705-73283080-0d5f-11eb-8a10-c0f166ed13a9.jpeg" width="320"/> | <img src="https://user-images.githubusercontent.com/6936373/95818711-76232100-0d5f-11eb-802f-9cbe76454e8d.jpeg" width="320"/> |

## Compatibility

The picker uses UIKit's `UIColorPickerViewController`, available from iOS 14. Set your app's deployment target to the higher of iOS 14 and the minimum required by your React Native version. For example, [React Native 0.76 requires iOS 15.1](https://reactnative.dev/blog/2024/10/23/release-0.76-new-architecture).

Version 0.1.3 was tested with React Native 0.76.3 and React 18.3.1 on an iOS 18.3 simulator with both the legacy and New Architecture. The module uses the React Native bridge and runs through the interoperability layer when the New Architecture is enabled.

In a cross-platform app, offer the picker only on iOS. For Expo, build an iOS development client that includes the native module. Expo Go includes a fixed set of native libraries. [Expo development builds](https://docs.expo.dev/develop/development-builds/introduction/)

## Installation

- using `npm`:

```sh
npm install react-native-color-picker-ios
```

- using `yarn`:

```sh
yarn add react-native-color-picker-ios
```

For a React Native CLI app, install the pods and rebuild the iOS app from the project root:

```sh
(cd ios && pod install)
npx react-native run-ios
```

If your project pins CocoaPods with Bundler, use `bundle exec pod install` in the first command.

## Usage

```jsx
import * as React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import ColorPicker from 'react-native-color-picker-ios';

const ColorSelectComponent = () => {
  const handlePress = () => {
    ColorPicker.showColorPicker(
      { supportsAlpha: true, initialColor: 'cyan' },
      (color) => {
        console.log(color);
      }
    );
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <Text>Click to Select Color</Text>
    </TouchableOpacity>
  );
};
```

## Reference

### Methods

### `showColorPicker()`

```jsx
ColorPicker.showColorPicker(options, callback);
```

Presents the system picker. The callback receives the selected color as a `#RRGGBBAA` string. For example, opaque cyan is `#00FFFFFF`.

#### Options

| Name          | Type    | Required | default | Description                                                |
| ------------- | ------- | -------- | ------- | ---------------------------------------------------------- |
| supportsAlpha | boolean | NO       | false   | if `true`, user are allowed to chose opacity of the color. |
| initialColor  | string  | NO       | `#000`  | sets initialColor selected by the picker                   |

## Contributing

See the [contributing guide](CONTRIBUTING.md) to learn how to contribute to the repository and the development workflow.

## License

MIT

[build-badge]: https://github.com/Naturalclar/react-native-color-picker-ios/actions/workflows/ci.yml/badge.svg?branch=master
[build]: https://github.com/Naturalclar/react-native-color-picker-ios/actions/workflows/ci.yml
[version-badge]: https://img.shields.io/npm/v/react-native-color-picker-ios.svg?style=flat-square
[package]: https://www.npmjs.com/package/react-native-color-picker-ios
[license-badge]: https://img.shields.io/npm/l/react-native-color-picker-ios.svg?style=flat-square
[license]: https://opensource.org/licenses/MIT
