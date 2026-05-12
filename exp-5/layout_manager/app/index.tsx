import React, { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";

export default function Index() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const reset = () => {
    setUsername("");
    setPassword("");
  };

  const submit = () => {
    const u = username;
    const p = password;

    if (u == "" || p == "") {
      Alert.alert("Enter valid username or password");
      return;
    }

    Alert.alert("Submitted succesfully!");
    reset();
  };
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 32 }}>Login</Text>
      <View style={{ padding: 10, margin: 10 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text>Username: </Text>
          <TextInput
            placeholder="Enter your username"
            value={username}
            onChangeText={setUsername}
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text>Password: </Text>
          <TextInput
            placeholder="Enter your Password"
            value={password}
            onChangeText={setPassword}
          />
        </View>
        <View style={{ gap: 10 }}>
          <Button title="Reset" onPress={reset} />
          <Button title="Submit" onPress={submit} />
        </View>
      </View>
    </View>
  );
}
