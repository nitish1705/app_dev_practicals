import { Alert, Button, Text, View } from "react-native";
import * as Location from 'expo-location';
import React, {useState} from 'react';

export default function Index() {
  const [locationtext, setLocationtext] = useState("Tap below button to show text");

  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted'){
      Alert.alert('Permission Denied', 'Location permission is required. Do you want to go to settings menu?');
      setLocationtext("Permission Denied!");
      return;
    }

    try {
      setLocationtext("Fetching location...");
      let location = await Location.getCurrentPositionAsync({});
      const lat = location.coords.latitude;
      const long = location.coords.longitude;

      const message = `Your location: -\nLat: ${lat} -\nLong: ${long}`;
      setLocationtext(message);
      Alert.alert("Location found!", message);
    }

    catch (error) {
      Alert.alert('GPS is Disabled', 'Please ensure your device GPS is turned on.');
      setLocationtext('Unable to fetch location.');
    }
  }


  return (
    <View style={{flex: 1,justifyContent: "center",alignItems: "center",}}>
      <Text>{locationtext}</Text>
      <Button 
      title="show location"
      onPress={getLocation}/>
    </View>
  );
}
