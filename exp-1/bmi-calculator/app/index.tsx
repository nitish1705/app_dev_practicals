import { Text, View , TextInput, Button, Alert} from "react-native";
import React, {useState} from "react";


export default function Index() {

  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [Category, setCategory] = useState("");


  const calculateBMI = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if( !w || !h || h <= 0 || w <= 0){
      Alert.alert("Enter valid height or weight");
      return;
    }

    const heightInMeters = h / 100;

    const bmiValue = (w / (heightInMeters * heightInMeters)).toFixed(1);

    setBmi(bmiValue);

    if (parseFloat(bmiValue) < 18.5)
      setCategory("Underweight");
    else if (parseFloat(bmiValue) < 24.9)
      setCategory("Normal weight");
    else if (parseFloat(bmiValue) < 29.9)
      setCategory("Overweight");
    else
      setCategory("Obese");
  }

  return (
    <View style={{flex: 1, justifyContent: "center", alignItems: "center", }}>
      <View style = {{flexDirection: "row", justifyContent: "center", alignItems : "center", gap: 20}}>
        <Text>Weight: </Text>
        <TextInput placeholder="Enter your wieght" value={weight} keyboardType="numeric" onChangeText={setWeight} style = {{ borderWidth: 1, borderColor : "black"}} />
      </View>
      <View style = {{flexDirection: "row", justifyContent: "center", alignItems : "center", gap: 20, marginTop: 20}}>
        <Text>Height: </Text>
        <TextInput placeholder="Enter your wieght" value={height} keyboardType="numeric" onChangeText={setHeight} style = {{ borderWidth: 1, borderColor : "black"}} />
      </View>
      <View style ={{paddingTop: 20}}>
        <Button
        title="Calculate BMI"
        onPress={calculateBMI}
      />
      </View>
        {bmi && (
          <View>
            <Text>Calculated BMI : {bmi}</Text>
            <Text>Your Category: {Category}</Text>
          </View>
        )}

    </View>
  );
}
