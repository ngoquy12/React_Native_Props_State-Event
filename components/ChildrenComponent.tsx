import React from "react";
import { Text, View } from "react-native";
import GrandChildrenComponent from "./GrandChildrenComponent";

interface PropTypes {
  userName?: string;
  age?: number;
}

export default function ChildrenComponent({ userName, age = 18 }: PropTypes) {
  return (
    <View>
      <Text>ChildrenComponent</Text>
      <Text>User Name of Children: {userName}</Text>
      <Text>Age of Children: {age}</Text>

      <GrandChildrenComponent
        email="nva@gmail.com"
        userName={userName}
        age={age}
      />
    </View>
  );
}
