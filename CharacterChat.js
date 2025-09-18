import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";

export default function CharacterChat() {
  const [character, setCharacter] = useState("");
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChat = async () => {
    if (!character || !question) {
      alert("Please enter both character and question!");
      return;
    }

    setLoading(true);
    setReply("");

    try {
      const response = await fetch("http://10.0.2.2:5000/chat", { // for Android Emulator use 10.0.2.2
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ character, question }),
      });

      const data = await response.json();
      if (data.reply) {
        setReply(data.reply);
      } else {
        setReply("⚠️ Error: " + data.error);
      }
    } catch (err) {
      setReply("⚠️ Could not connect to server");
    }
    setLoading(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🎭 Character Chatbot</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter a character (e.g., Albert Einstein)"
        value={character}
        onChangeText={setCharacter}
      />

      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Ask your question..."
        value={question}
        onChangeText={setQuestion}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={handleChat} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? "Thinking..." : "Ask Character"}</Text>
      </TouchableOpacity>

      {reply ? (
        <View style={styles.replyBox}>
          <Text style={styles.replyTitle}>{character} (AI):</Text>
          <Text style={styles.replyText}>{reply}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f0f4f8",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2563eb",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    width: "100%",
    marginBottom: 15,
    backgroundColor: "white",
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  replyBox: {
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#e0f2fe",
    width: "100%",
  },
  replyTitle: {
    fontWeight: "bold",
    color: "#1e3a8a",
    marginBottom: 5,
  },
  replyText: {
    color: "#111827",
  },
});
