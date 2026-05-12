import React, { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
type Transaction = {
  id: string;
  amount: number;
  catagory: string;
  date: string;
};

export default function Index() {
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);
  const [transractions, setTransactions] = useState<Transaction[]>([]);

  const addIncome = () => {
    const a = parseInt(amount);
    const c = category;
    const d = date;
    if (!a || !c || !d || a <= 0) {
      Alert.alert("Enter correct Details");
      return;
    }
    const transaction: Transaction = {
      id: Date.now().toString(),
      amount: a,
      catagory: c,
      date: d,
    };

    setTransactions([...transractions, transaction]);

    setIncome(a + income);
    setAmount("");
    setCategory("");
    setDate("");

    return;
  };
  const addExpense = () => {
    const a = parseInt(amount);
    const c = category;
    const d = date;
    if (!a || !c || !d || a <= 0) {
      Alert.alert("Enter correct Details");
      return;
    }
    const transaction: Transaction = {
      id: Date.now().toString(),
      amount: a,
      catagory: c,
      date: d,
    };

    setTransactions([...transractions, transaction]);

    setExpense(a + expense);
    setAmount("");
    setCategory("");
    setDate("");

    return;
  };

  return (
    <View style={{ flex: 1, paddingTop: 50 }}>
      <Text style={{ fontSize: 32, alignItems: "center" }}>
        Expense Manager
      </Text>
      <View style={{ margin: 10 }}>
        <TextInput
          placeholder="Enter Category"
          style={styles.input}
          value={category}
          onChangeText={setCategory}
        />
        <TextInput
          placeholder="Enter Amount"
          style={styles.input}
          value={amount}
          onChangeText={setAmount}
        />
        <TextInput
          placeholder="Enter Date"
          style={styles.input}
          value={date}
          onChangeText={setDate}
        />

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Button title="Add Expense" onPress={addExpense} />
          <Button title="Add Income" onPress={addIncome} />
        </View>
      </View>

      <View style={styles.container}>
        <Text>Income: ₹{income}</Text>
        <Text>Expense: ₹{expense}</Text>
      </View>

      <View>
        {transractions.length > 0 ? (
          <FlatList
            data={transractions}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View>
                <Text>
                  {item.date} - {item.catagory}: ${item.amount.toFixed(2)}
                </Text>
              </View>
            )}
          />
        ) : (
          <Text>No Transactions</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "grey",
    margin: 10,
  },

  container: {
    margin: 10,
    padding: 10,
    gap: 12,
    borderWidth: 1,
    borderRadius: 20,
  },
});
