

import React from "react";
import { Linking, Platform, ScrollView, StyleSheet, View } from "react-native";
import Markdown from "react-native-markdown-display";

type Message = { sender: "user" | "ai"; content: string };

type Props = {
  data: Message[];
};

export const MessageList = ({ data }: Props) => {
  return (
    <ScrollView style={styles.scrollView} keyboardShouldPersistTaps="handled">
      {data.map((message, index) => (
        <View
          key={index}
          style={[
            styles.messageContainer,
            message.sender === "user" ? styles.userMessageWrapper : styles.aiMessageWrapper
          ]}
        >
          <View style={[styles.messageBubble, message.sender === "user" ? styles.userMessage : styles.aiMessage]}>
            <Markdown
              style={{
                body: { color: "white", fontSize: 16 },
                code_inline: {
                  backgroundColor: "rgba(0,0,0,0.3)",
                  color: "white",
                  paddingHorizontal: 4,
                  paddingVertical: 2,
                  borderRadius: 4,
                  fontFamily: Platform.OS === "ios" ? "Courier New" : "monospace",
                },
                code_block: {
                  backgroundColor: "rgba(0,0,0,0.3)",
                  color: "white",
                  padding: 12,
                  borderRadius: 8,
                  fontFamily: Platform.OS === "ios" ? "Courier New" : "monospace",
                  marginVertical: 8,
                  borderWidth: 1,
                  borderColor: "rgba(255,255,255,0.1)",
                },
              }}
              onLinkPress={(url) => {
                Linking.openURL(url);
                return false;
              }}
            >
              {message.content}
            </Markdown>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: { flex: 1, paddingHorizontal: 16, paddingVertical: 8 },
  messageContainer: { flexDirection: "row", marginBottom: 12 },
  messageBubble: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 24, maxWidth: "85%" },
  userMessageWrapper: { justifyContent: "flex-end" },
  aiMessageWrapper: { justifyContent: "flex-start" },
  userMessage: { backgroundColor: "#09BC8A", alignSelf: "flex-end" },
  aiMessage: { backgroundColor: "#1f1f22", alignSelf: "flex-start" }
});

