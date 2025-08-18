# COMP4216/COMP5216 - T02 - Understanding Flex Box

## Lets Add a Flexbox component to your project

# Add a new file

- Name it flexbox.tsx

  ```
  ./
  ├─app # Entry point to the app
    ├─index.tsx # First component
    ├─enrolments.tsx # Second component
    ├─flexbox.tsx # Third component
  ```

# Add this sample code

```tsx
import React from "react";
import { StyleSheet, View } from "react-native";
import { Link } from "expo-router";

type Props = {};

const FlexBox = (props: Props) => {
  return (
    <View
      style={[
        styles.container,
        {
          // Try setting `flexDirection` to `"row"`.
          flexDirection: "column",
        },
      ]}
    >
      <View
        style={[
          {
            // Try setting `flexDirection` to `"column"`.
            flexDirection: "row",
          },
          { flex: 1, backgroundColor: "red" },
        ]}
      >
        <View style={{ flex: 1, backgroundColor: "darkblue" }} />
        <View style={{ flex: 2, backgroundColor: "blue" }} />
        <View style={{ flex: 3, backgroundColor: "lightblue" }} />
      </View>
      <View style={{ flex: 2, backgroundColor: "darkorange" }} />
      <View style={{ flex: 3, backgroundColor: "green" }} />
      <Link style={styles.link} href="/">
        Home
      </Link>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "lightblue",
    padding: 10,
  },
  link: {
    color: "blue",
    textDecorationLine: "underline",
    fontWeight: "bold",
  },
});

export default FlexBox;
```

# Link it to the Home page

```tsx
<Link style={styles.link} href="/flexbox">
  Flex Box Demo
</Link>
```

# Now lets play with Flexbox parameters

- Try changing numbers and see how it works.
- Try changing direction
