import { Tabs, useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import NewListingButton from "../../components/NewListingButton";
import colors from "../../constants/colors";
import useNotifications from "../../hooks/useNotifications";
import { useWishlist } from "../../context/WishlistContext";

export default function TabsLayout() {
  useNotifications();
  const router = useRouter();
  const wishlistContext = useWishlist();
  const wishlistCount =
    wishlistContext?.favoriteIds?.length ||
    wishlistContext?.wishlistIds?.length ||
    0;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.medium,
        tabBarStyle: {
          paddingBottom: 6,
          paddingTop: 6,
          height: 60,
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarLabel: "Home",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="home-variant-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="wishlist"
        options={{
          tabBarLabel: "Wishlist",
          tabBarBadge: wishlistCount > 0 ? wishlistCount : undefined,
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="heart-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="sell"
        options={{
          tabBarLabel: "Sell",
          tabBarButton: () => (
            <NewListingButton onPress={() => router.push("/(tabs)/sell")} />
          ),
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="plus-circle"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="offers"
        options={{
          tabBarLabel: "Offers",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="tag-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="my-listings"
        options={{
          tabBarLabel: "My Listings",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="format-list-bulleted"
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
