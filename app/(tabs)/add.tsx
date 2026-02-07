import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { useState, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

type Snack = {
  snackName: string
  snackPrice: string
}

export default function Add() {

  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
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

  async function addSnack() {
    if (!name || !price) return

    const snack = {
      snackName: name,
      snackPrice: price
    }

    const newSnack = [...allSnack, snack]
    await AsyncStorage.setItem("snack", JSON.stringify(newSnack))

    setName("")
    setPrice("")
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>➕ เพิ่มรายการขนม</Text>

      <TextInput
        style={styles.input}
        placeholder="ชื่อขนม"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="ราคา"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <TouchableOpacity style={styles.btn} onPress={addSnack}>
        <Text style={styles.btnText}>บันทึก</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7FB',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  btn: {
    backgroundColor: '#4E7DFF',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 10,
  },
  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
})