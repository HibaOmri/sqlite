import React, { useEffect, useState } from 'react'; [cite: 30]
import { View, Text, TextInput, Button, FlatList } from 'react-native'; [cite: 31]
import { initDB, getNotes, addNote, deleteNote } from './database'; [cite: 32]

export default function App() {
  const [notes, setNotes] = useState([]); [cite: 34]
  const [text, setText] = useState(''); [cite: 35]

  useEffect(() => {
    (async () => {
      await initDB(); [cite: 38]
      const data = await getNotes(); [cite: 39]
      setNotes(data); [cite: 40]
    })();
  }, []); [cite: 42]

  const handleAdd = async () => {
    if (text.length > 0) {
      await addNote(text); [cite: 45]
      const data = await getNotes(); [cite: 46]
      setNotes(data); [cite: 47]
      setText(''); [cite: 48]
    }
  };

  const handleDelete = async (id) => {
    await deleteNote(id); [cite: 52]
    const data = await getNotes(); [cite: 53]
    setNotes(data); [cite: 54]
  };

  return (
    <View style={{ padding: 20, marginTop: 50 }}> [cite: 57]
      <Text style={{ fontSize: 24 }}> 📒  Mes Notes</Text> [cite: 58]
      <TextInput
        placeholder="Nouvelle note..." [cite: 60]
        value={text} [cite: 61]
        onChangeText={setText} [cite: 62]
        style={{ borderWidth: 1, padding: 8, marginVertical: 10 }} [cite: 63]
      />
      <Button title="Ajouter" onPress={handleAdd} /> [cite: 65]
      <FlatList
        data={notes} [cite: 67]
        keyExtractor={(item) => item.id.toString()} [cite: 68]
        renderItem={({ item }) => (
          <Text
            [cite_start]style={{ fontSize: 18, marginVertical: 5 }} [cite: 71]
            [cite_start]onPress={() => handleDelete(item.id)} [cite: 72]
          >
            {item.text}  ❌ [cite: 74]
          </Text>
        )}
      /> [cite: 77]
    </View>
  );
}