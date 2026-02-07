import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native'
import { useState, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

type Snack = {
  snackName: string,
  snackPrice: string
}

export default function Home() {

  const [allSnack, setALLSnack] = useState<Snack[]>([])

  useEffect(() => {
    loadSnack()
  }, [])

  async function loadSnack() {
    const data = await AsyncStorage.getItem("snack")
    if (data) {
      setALLSnack(JSON.parse(data))
    }
  }

  async function removeSnack(index: number) {
    const newSnack = allSnack.filter((_, i) => i !== index)
    setALLSnack(newSnack)
    await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🍿 หน้าแรก</Text>

      <FlatList
        data={allSnack}
        keyExtractor={(_, i) => i.toString()}
        ListEmptyComponent={
          <Text style={styles.empty}>ยังไม่มีรายการขนม</Text>
        }
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.name}>{item.snackName}</Text>
              <Text style={styles.price}>{item.snackPrice} บาท</Text>
            </View>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => removeSnack(index)}
            >
              <Text style={styles.deleteText}>ลบ</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    padding: 16,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
  },
  price: {
    fontSize: 14,
    color: '#777',
    marginTop: 4,
  },
  deleteBtn: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
  },
  deleteText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  empty: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#999',
  },
})