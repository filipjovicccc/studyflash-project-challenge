
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";

type Props = {
  sendMessage: string;
  setSendMessage: (text: string) => void;
  handleSendMessage: () => void;
  loading: boolean;
};

export const MessageInput = ({ sendMessage, setSendMessage, handleSendMessage, loading }: Props) => {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Ask me anything..."
        placeholderTextColor="#888B9C"
        multiline
        value={sendMessage}
        onChangeText={setSendMessage}
        style={styles.input}
      />
      <TouchableOpacity
        onPress={handleSendMessage}
        disabled={!sendMessage.trim() || loading}
        style={styles.button}
      >
        <Ionicons name="send" size={20} color="black" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 8,
    alignItems: "flex-end",
    backgroundColor: "black",
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "gray",
    paddingHorizontal: 8
  },
  input: {
    flex: 1,
    maxHeight: 120,
    minHeight: 40,
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#303035ff",
    color: "white",
    borderRadius: 15,
    fontSize: 19
  },
  button: {
    backgroundColor: "white",
    borderRadius: 999,
    padding: 10
  }
});

