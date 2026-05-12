import { Alert, Button, FlatList, Text, TextInput, View } from "react-native";
import * as SQlite from "expo-sqlite";
import { useEffect, useState } from "react";

const db = SQlite.openDatabaseSync("MyDB.db");

type Contact = {
  id : number,
  name : string,
  email : string
}

export default function Index() {

  useEffect(() => {
    db.execSync(`create table if not exists contacts(id integer primary key, name text, email text);`);
  }, []);

  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [contacts, setContacts] = useState<any[]>([]);

  const reset = () => {
    setId("");
    setName("");
    setEmail("");
  }

  const insert = () => {
    if(!id || !name || !email){
      Alert.alert("Enter correct details!");
      return;
    }
    try {
      db.runSync('insert into contacts values (? , ? , ?)', [parseInt(id), name, email]);
      Alert.alert("Contact inserted successfully!");
      reset();
      selectAllContacts();
    }
    catch (error) {
      Alert.alert("Info", "Contact insertion failed! ID might already exist.");
    }
  }

  const selectAllContacts = () => {
    const allrow = db.getAllSync("Select * from contacts");
    setContacts(allrow);
    if(allrow.length == 0){
      Alert.alert("Info", "No contacts to be shown");
    }
  };

  const selectContact = () => {
    if(!id || parseInt(id) <= 0){
      Alert.alert("Enter correct id");
      return;
    }

    const row = db.getFirstSync("select * from contacts where id = ?", [parseInt(id)]) as Contact;

    if(row){
      Alert.alert("Info", `Contact found!\nID: ${row.id}, NAME: ${row.name}, EMAIL: ${row.email}`);
    }
    else{
      Alert.alert("Not Found", "No contact found with this ID");
    }
  };

  const updateContact = () => {
    if(!id || !name || !email){
      Alert.alert("Error", "Enter correct fields");
      return;
    }
    const result = db.runSync("update contacts set name = ?, email = ? where id = ?", [name, email, parseInt(id)]);

    if(result.changes > 0){
      Alert.alert("Success", "Contacts updated");
      selectAllContacts();
    }
    else{
      Alert.alert("Error", "Update failed, try again later!");
    }
  };

  const deleteContact = () => {
    if(!id){
      Alert.alert("Error", "Enter correct contact!");
      return;
    }
    const result = db.runSync("delete from contacts where id = ?", [parseInt(id)]);

    if(result.changes > 0){
      Alert.alert("Success!", "Contact Deleted");
      reset();
      selectAllContacts();
    }
    else{
      Alert.alert("Error", "Id does not exist to delete");
    }
  };

  return (
    <View style={{flex: 1,justifyContent: "center",alignItems: "center", margin: 50}}>
      <Text style ={{fontSize: 32}}>SQL app</Text>
      <View style = {{ padding: 10, margin: 10, gap: 10, width: 300}}>
        <TextInput placeholder="Enter ID" value={id} onChangeText={setId} style={{borderWidth: 1, borderColor: "black", borderRadius: 10, padding: 5}}/>
        <TextInput placeholder="Enter Name" value={name} onChangeText={setName} style={{borderWidth: 1, borderColor: "black", borderRadius: 10, padding: 5}}/>
        <TextInput placeholder="Enter Email" value={email} onChangeText={setEmail} style={{borderWidth: 1, borderColor: "black", borderRadius: 10, padding: 5}}/>
      </View>
      <View style= {{gap : 10, padding : 10, margin: 10, flexDirection: "row"}}>
        <Button title="Insert" onPress={insert} color="#4CAF50" />
        <Button title="Update" onPress={updateContact} color="#2196F3" />
        <Button title="Delete" onPress={deleteContact} color="#f44336" />
      </View>
      <View style={{gap : 10, padding : 10, margin: 10, flexDirection: "row"}}>
        <Button title="Select One (by ID)" onPress={selectContact} color="#9C27B0" />
        <Button title="Select All" onPress={selectAllContacts} color="#FF9800" />
      </View>

      <FlatList
        style={{ marginTop: 20, width: 300 }}
        data={contacts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ padding: 10, borderWidth: 1, borderColor: '#ccc', marginBottom: 5, borderRadius: 5 }}>
            <Text style={{}}>ID: {item.id}</Text>
            <Text style={{}}>Name: {item.name}</Text>
            <Text style={{}}>Email: {item.email}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20 }}>No contacts to display. Press "Select All" or add a new contact.</Text>
        }
      />
    </View>
  );
}