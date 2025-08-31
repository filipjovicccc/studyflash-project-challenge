import { MessageInput } from "@/components/MessageInput";
import { MessageList } from "@/components/MessageList";
import { GOOGLE_GENERATIVE_AI_API_KEY } from "@/env";
import { GoogleGenerativeAI } from "@google/generative-ai";
import React, { useState } from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
type Message = { sender: "user" | "ai"; content: string };
type ApiMessage = { role: "user" | "model"; parts: { text: string }[] };

export default function App() {
  const [data, setData] = useState<Message[]>([
    { sender: "ai", content: "Hello! I'm your assistant. How can I help you today?" },
  ]);
  const [apiHistory, setApiHistory] = useState<ApiMessage[]>([]);
  const [sendMessage, setSendMessage] = useState("");
  const [loading, setLoading] = useState(false);
  

  const finalizeLastMessage = (text: string) => {
    setData(prev =>
      prev.map((msg, i) =>
        i === prev.length - 1 ? { sender: "ai", content: text } : msg
      )
    );
  };

  const handleSendMessage = async () => {
    if (!sendMessage.trim() || loading) return;

    const userMessage: Message = { sender: "user", content: sendMessage.trim() };
    setData(prev => [...prev, userMessage]);
    setApiHistory(prev => [...prev, { role: "user", parts: [{ text: sendMessage.trim() }] }]);
    setSendMessage("");
    setLoading(true);

    const typingIndicator: Message = { sender: "ai", content: "..." };
    setData(prev => [...prev, typingIndicator]);

    try {
      const APIKey = GOOGLE_GENERATIVE_AI_API_KEY;
      const generativeAi = new GoogleGenerativeAI(APIKey);
      const model = generativeAi.getGenerativeModel({ model: "gemini-1.5-flash" });
      const chat = model.startChat({ history: apiHistory });
      const result = await chat.sendMessage(userMessage.content);
      const responseText = result.response.text();

      finalizeLastMessage(responseText);
      setApiHistory(prev => [...prev, { role: "model", parts: [{ text: responseText }] }]);
    } catch (error) {
      console.error("Error sending message:", error);
      finalizeLastMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Chat</Text>
        </View>

        <MessageList data={data} />

        <MessageInput
          sendMessage={sendMessage}
          setSendMessage={setSendMessage}
          handleSendMessage={handleSendMessage}
          loading={loading}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "black" },
  header: { paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: "gray", alignItems: "center" },
  headerText: { color: "#09BC8A", fontSize: 20, fontWeight: "700" }
});


