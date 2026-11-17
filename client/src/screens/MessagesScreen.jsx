import React, { useCallback, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";

import Screen from "../components/Screen";
import ListItem from "../components/ListItem";
import ListItemSeparator from "../components/ListItemSeparator";
import ActivityIndicator from "../components/ActivityIndicator";
import AppText from "../components/AppText";
import TopHeader from "../components/TopHeader";
import colors from "../constants/colors";
import messagesApi from "../api/messages";
import { openChat } from "../utils/navigation";

function MessagesScreen() {
  const router = useRouter();
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadConversations = async () => {
    setLoading(true);
    try {
      const res = await messagesApi.getConversations();
      if (res.ok) {
        setConversations(res.data || []);
      }
    } catch (e) {
      console.log("Error loading conversations:", e);
    }
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadConversations();
    }, [])
  );

  return (
    <Screen style={styles.screen}>
      <TopHeader title="My Messages" showBack />
      <ActivityIndicator visible={loading} />

      {conversations.length === 0 && !loading && (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons
            name="chat-processing-outline"
            size={64}
            color={colors.medium}
          />
          <AppText style={styles.emptyTitle}>No Conversations Yet</AppText>
          <AppText style={styles.emptySubtitle}>
            When buyers or sellers message you about a listing, your chats will
            appear here.
          </AppText>
        </View>
      )}

      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={ListItemSeparator}
        refreshing={loading}
        onRefresh={loadConversations}
        renderItem={({ item }) => (
          <ListItem
            title={item.otherUser?.name || "User"}
            titleLines={1}
            subTitle={`${item.listing?.title ? item.listing.title + ": " : ""}${item.lastMessage}`}
            subTitleLines={2}
            avatarUri={item.otherUser?.avatar}
            showChevrons={true}
            onPress={() => openChat(router, item.listing, item.otherUser)}
          />
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.light,
    flex: 1,
  },
  emptyContainer: {
    padding: 30,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 50,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.dark,
    marginTop: 14,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.medium,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 20,
  },
});

export default MessagesScreen;
