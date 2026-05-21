# ReactNative-practice-camera

A simple React Native project demonstrating camera functionality. This repository is intended for learning and experimentation with camera integration in React Native mobile applications.

## Features

- Open and display device camera
- Capture photos and preview images
- (Add or remove features as appropriate)

## Screenshots

(Add screenshots here if available)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)
- [React Native CLI](https://reactnative.dev/docs/environment-setup)
- Xcode (for iOS development) or Android Studio (for Android development)
- A physical device or emulator/simulator

### Installation

1. Clone the repository:

    ```sh
    git clone https://github.com/LeoSudario/ReactNative-practice-camera.git
    cd ReactNative-practice-camera
    ```

2. Install dependencies:

    ```sh
    npm install
    # or
    yarn install
    ```

3. Link native dependencies (if using React Native <= 0.59):

    ```sh
    react-native link
    ```

4. Install necessary camera permissions and packages, e.g., with [react-native-camera](https://github.com/react-native-camera/react-native-camera):

    ```sh
    npm install react-native-camera --save
    # or
    yarn add react-native-camera
    ```

    **Note:** Follow additional linking instructions from the camera package's README if needed.

### Usage

1. Run the app on iOS:

    ```sh
    npx react-native run-ios
    ```

2. Run the app on Android:

    ```sh
    npx react-native run-android
    ```

### Permissions

Ensure you have added the necessary permissions to your project:

- **Android:**  
    Add the following lines to `android/app/src/main/AndroidManifest.xml`:

    ```xml
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE"/>
    ```

- **iOS:**  
    Add the following to your `Info.plist` file:

    ```xml
    <key>NSCameraUsageDescription</key>
    <string>We need to use your camera to take photos.</string>
    ```

## Project Structure

```
ReactNative-practice-camera/
├── android/
├── ios/
├── src/
│   └── (your components and code)
├── App.js
├── package.json
└── ...
```

## Contributing

Contributions are welcome! Please open issues or submit pull requests for improvements and bugfixes.

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgements

- [React Native](https://reactnative.dev/)
- [react-native-camera](https://github.com/react-native-camera/react-native-camera)