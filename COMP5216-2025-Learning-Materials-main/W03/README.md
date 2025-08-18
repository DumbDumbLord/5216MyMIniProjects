# COMP4216/COMP5216 W03 Lecture Activity and Mini Project

## Step 1 - Create a blank app

### Make a react native blank app with TypeScript enabled

We will use the `--template` option to make our repo to be minimalistic. So we can build it up on our own.

```bash
npx create-expo-app@latest mp-week-03 --template blank-typescript
```

### Run the app

To see how the app looks like, run the following command.

```bash
# Change into the appropriate directory
cd mp-week-03

# run the start script
npm start
```

You can either use your phone to scan the QR code, or use the web version.
If you do use your phone (i.e., `Expo Go App`), make sure to enable _local network_ in your phone settings under the _Expo Go_ (We may still experience issues in the university network.). If you use the browser you will see a blank screen with instructions to edit the app in the app.

### Web simulator

To run on the web simulator, make sure you have installed the following dependencies.

```
npx expo install react-dom react-native-web @expo/metro-runtime
```

You can also install Chrome extension `React Native DevTools` for your browser.

### Android or iOS simulators

To run iOS or Android simulators, you need to have `XCode` or `Android SDK` installed respectively.

## What have we created?

These are the key important files.

```
./
├─app.json          # Application settings
├─package.json      # Package settings and scripts
├─index.ts          # Entry point to the app
├─App.tsx           # First component
├─tsconfig.json     # Configuration of TS
├─assets            # Static objects (e.g., images, icons, etc.)
|   ├─adaptive-icon.png
|   ├─favicon.png
|   ├─icon.png
|   └splash-icon.png

```

# Let's start developing our app

## Using `Expo Router`

### Why _expo-router_?

- Expo Router provides **file-based routing**
- Same components and routing logic across multiple platforms.
- Simplified navigation management

  - No need for registering routes:

  ```
  ./
  ├─index.ts          # Entry point to the app
  ├─App.tsx           # First component
  ```

- Support for dynamic routes and deep linking (We will see this in future)

### Switching to _expo-router_

- Install expo router package [manually](https://docs.expo.dev/router/installation/#manual-installation)
  ```
  npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar
  ```
- Change the entry point to the app in `package.json`

  ```json
    "main": "expo-router/entry",
  ```

- Add a deep linking scheme in your `app.json`

  - URL scheme(s) to link into your app e.g. `COMP5216://`

  ```json
    "scheme": "your-app-scheme" # I used COMP5216
  ```

- Delete the route registration files:

  ```
  ./
  ├─index.ts # Entry point to the app
  ├─App.tsx # First component

  ```

- Create an `app` folder, and a component inside it:

  ```
  ./
  ├─app # Entry point to the app
    ├─index.tsx # First component

  ```

### Create a Home Screen

- Create a RN functional component inside this file
- Use the snippet `tsrnfs`
- It should create the default component

  ```tsx
  import { StyleSheet, Text, View } from "react-native";
  import React from "react";

  type Props = {};

  const index = (props: Props) => {
    return (
      <View>
        <Text>index</Text>
      </View>
    );
  };

  export default index;

  const styles = StyleSheet.create({});
  ```

- We can change the component name:

  ```tsx
  import { StyleSheet, Text, View } from "react-native";
  import React from "react";

  type Props = {};

  const Home = (props: Props) => {
    return (
      <View>
        <Text>Home</Text>
      </View>
    );
  };

  export default Home;

  const styles = StyleSheet.create({});
  ```

### Playing with components

- "props" (properties) are used to pass data from parent components to child components

  - We will use these later...

  ```tsx
  type Props = {}

  const Home = (props: Props) => {
  ```

- Add another text field

  ```tsx
  import { StyleSheet, Text, View } from "react-native";
  import React from "react";

  type Props = {};

  const Home = (props: Props) => {
    return (
      <View>
        <Text>Welcome to COMP5216!</Text>
        <Text>My name: Anusha</Text>
      </View>
    );
  };

  export default Home;

  const styles = StyleSheet.create({});
  ```

- What if you add **two** views?

  ```tsx
  import { StyleSheet, Text, View } from "react-native";
  import React from "react";

  type Props = {};

  const Home = (props: Props) => {
    return (
      <View>
        <Text>Welcome to COMP5216!</Text>
      </View>
      <View>
        <Text>My name: Anusha</Text>
      </View>
    );
  };

  export default Home;

  const styles = StyleSheet.create({});
  ```

- This triggers an error
  - When you are returning or rendering multiple JSX elements, they **must be enclosed within a single parent element**

### Dynamic Values

- What if the we have to get the values from a variable

  ```tsx
  const userName: String = "Anusha";
  ```

- For dynamic values, we use `{}`

  ```tsx
  <Text>My name: {userName}</Text>
  ```

### A little bit of styling

- We can apply a style (e.g., `CSS`)

  - Using an inline style

  ```tsx
  <View style={{ backgroundColor: 'lightblue', padding: 10 }}>
  ```

  - We can alsp use `StyleSheet` components (preferred)

    - Create the object

    ```jsx
    const styles = StyleSheet.create({
      container: {
        backgroundColor: "lightblue",
        padding: 10,
      },
    });
    ```

    - Attach it to the component

    ```jsx
    <View style={styles.container}>
    ```

- You can use any other variable name in place of `styles`, `container`, etc.
- This is not vanilla `CSS`
  - We create a `JSON` object with styles
  - Use different names and structure
    - `background-color` in CSS becomes `backgroundColor`

### Layouts with Flexbox

- React Native uses Flexbox for layout
- Three important things to note:
  - Flex Direction (flexDirection)
    - Which way the layout happens
    - Defaults to `column` (i.e., top to bottom)
    - Can be `row`, `column-reverse` or `row-reverse`
  - `flex` gives the space a component occupy as a number
    - e.g., `flex: 1` means the component occupy all the space
  - Use `alignItems` (horizontal), and `justifyContent` (vertical) to manage the layout
- Try layout at:

  - https://reactnative.dev/docs/flexbox?language=typescript

- Lets make things goto the middle:

  ```jsx
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "lightblue",
      padding: 10,
    },
  });
  ```

- And add a few other styles
  - Make the title, bold, with larger font size
  - Add some spaces between the text.
  - A few useful properties `fontWeight`, `fontSize`, `padding`, `marginTop`, `marginBottom`, `margin`, etc.

## File Based Routing

- How do we add a new screen?
- A few different ways to do it

  - With expo, we can simply create a file

  ```
  ./
  ├─app # Entry point to the app
    ├─index.tsx # First component
    ├─enrolments.tsx # Second component

  ```

- Then, we repeat the same process
  - Make the component, and add the necessary text.

## How to `Link` the Pages?

- How are we actually going to see it?
- Use the Link component from `expo-router`
- Lets link `enrolments.tsx` to `index.tsx`

  ```tsx
  <Link href="/flexbox">Flex Box Demo</Link>
  ```

- We also have to get back, so, link the `index.tsx` in `enrolments.tsx`
  ```tsx
  <Link href="/">Home</Link>
  ```
- Add a bit of styles:
  ```tsx
  link: {
    color: "blue",
    textDecorationLine: "underline",
    fontWeight: "bold",
  },
  ```
- **Now it is your turn to complete the mini-project!!!**

---

<br><br><br>

# Submitting the mini-project

- For week 03 mini-project, your task is to follow the instruction in this document, and create an app that resembles the screen below:
  ![Show two mobile screens showing profile info and a list of enrolled subjects.](w03-mp.png)

- After creating the app, run the app in a simulator, or using `Expo go` app, and take screenshots of the every screen.
- Rename the `README.md` file in the folder to `INSTRUCTIONS.md`, and create a new `README.md` file.

  - In the new `README.md`, add a one sentence description of your project, your name, and include the screenshots of your working application.

- Then submit the results in the [Canvas quiz](https://canvas.sydney.edu.au/courses/66426/quizzes/315020).

## Upload to your repo

Once you completed the project, you must add it to your own repository you created last week under the [organization](https://github.sydney.edu.au/COMP5216-2025-S2) using the naming pattern: **COMP5216-2025-MP-unikey** (e.g. COMP5216-2025-MP-abcd1234, replace abcd1234 with your UniKey). If you did not create one last week, make sure to make one this week following this [guide](https://canvas.sydney.edu.au/courses/66426/files/44783305?module_item_id=2843176). Then, add your project folder `mp-week-03` to your repo, and push it to the github.

After pushing, copy the link to your commit as outlined in [here](https://canvas.sydney.edu.au/courses/66426/files/44783305?module_item_id=2843176), and paste the link to answer box of the [Canvas quiz](https://canvas.sydney.edu.au/courses/66426/quizzes/315020).

```

```
