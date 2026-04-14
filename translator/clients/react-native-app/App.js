import React, { useState } from 'react';
import { SafeAreaView, TextInput, Button, Text } from 'react-native';

export default function App() {
  const [text, setText] = useState("");
  const [translation, setTranslation] = useState("");

  const translate = async () => {
    const response = await fetch("http://localhost:8080/api/translate?text=" + encodeURIComponent(text), {
      headers: { "Authorization": "Basic " + btoa("admin:password") }
    });
    const result = await response.json();
    setTranslation(result.translation);
  };

  return (
    <SafeAreaView>
      <TextInput placeholder="Enter text" value={text} onChangeText={setText} />
      <Button title="Translate" onPress={translate} />
      <Text>{translation}</Text>
    </SafeAreaView>
  );
}
