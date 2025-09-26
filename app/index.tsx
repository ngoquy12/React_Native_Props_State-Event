import TodoList from "@/components/TodoList";
import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomePage() {
  return (
    <SafeAreaView style={styles.container}>
      <View>
        {/* <Text>Home Page</Text>

        <ParentComponent />

        <CustomeButton>
          <Button title="Button" />
        </CustomeButton>

        <CustomeButton>
          <Text>Button 2</Text>
        </CustomeButton>
        <CustomeButton>
          <View>
            <View></View>
          </View>
        </CustomeButton>
        <CustomeButton title="Button 4" /> */}

        {/* <DemoState /> */}
        <TodoList />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // alignItems: "center",
    // justifyContent: "center",
  },
});
