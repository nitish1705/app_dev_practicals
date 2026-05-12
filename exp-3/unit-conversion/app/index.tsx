import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";

export default function Index() {
  const [value, setValue] = useState("");
  const [type, setType] = useState("kmtomiles");
  const [res, setRes] = useState("");

  const convert = () => {
    const v = parseFloat(value);
    if (!v || v <= 0) {
      Alert.alert("Select correct details!");
      return;
    }

    if (type == "kmtomiles") {
      setRes((v * 0.621371).toFixed(2));
      return;
    }
    if (type == "milestokm") {
      setRes((v / 0.621371).toFixed(2));
      return;
    }
    if (type == "kgtopounds") {
      setRes((v * 2.2).toFixed(2));
      return;
    }
    if (type == "poundstokg") {
      setRes((v / 2.2).toFixed(2));
      return;
    }
    if (type == "cmtoinches") {
      setRes((v * 0.39).toFixed(2));
      return;
    }
    if (type == "inchestocm") {
      setRes((v / 0.39).toFixed(2));
      return;
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 32, fontWeight: 600 }}>Unit Convertor</Text>
      <View style={{ padding: 10, margin: 10, gap: 20 }}>
        <TextInput
          placeholder="Enter Value"
          value={value}
          onChangeText={setValue}
          style={{ borderWidth: 1, borderRadius: 10 }}
        />
        <Text>Select conversion Type</Text>
        <Picker
          selectedValue={type}
          onValueChange={(itemValue) => setType(itemValue)}
        >
          <Picker.Item
            label="Kilometers to Miles"
            value="kmtomiles"
            color="#000"
          />
          <Picker.Item
            label="Miles to Kilometers"
            value="milestokm"
            color="#000"
          />
          <Picker.Item
            label="Kilograms to Pounds"
            value="kgtopounds"
            color="#000"
          />
          <Picker.Item
            label="Pounds to Kilograms"
            value="poundstokg"
            color="#000"
          />
          <Picker.Item
            label="Centimeters to Inches"
            value="cmtoinches"
            color="#000"
          />
          <Picker.Item
            label="Inches to Centimeters"
            value="inchestocm"
            color="#000"
          />
        </Picker>
        <Button title="Convert" onPress={convert} />
        <Text>Result : {res}</Text>
      </View>
    </View>
  );
}
