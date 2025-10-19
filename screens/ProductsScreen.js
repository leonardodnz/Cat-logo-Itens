import React from "react";
import { View, Text, Button, FlatList, StyleSheet } from "react-native";

const products = [
  { id: "1", name: "Produto A", description: "Descrição do produto A" },
  { id: "2", name: "Produto B", description: "Descrição do produto B" },
  { id: "3", name: "Produto C", description: "Descrição do produto C" },
];

export default function ProductsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.name}>{item.name}</Text>
            <Button
              title="Ver Detalhes"
              onPress={() => navigation.navigate("ProductDetail", { product: item })}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  item: { marginBottom: 20 },
  name: { fontSize: 18, marginBottom: 5 },
});
