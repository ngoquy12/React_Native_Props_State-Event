import React from "react";
import { Pressable, StyleSheet } from "react-native";

interface PropTypes {
  title?: string;
  children?: React.ReactNode;
}

export default function CustomeButton({ title, children }: PropTypes) {
  return (
    <>
      <Pressable style={styles.button}>{children}</Pressable>
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 36,
    backgroundColor: "blue",
    borderWidth: 1,
    borderColor: "transparent",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
});
