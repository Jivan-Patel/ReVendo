export function openListingDetails(router, listing) {
  if (!listing) return;
  const id = (listing.id || listing._id || "").toString();
  router.push({
    pathname: "/listing/[id]",
    params: {
      id,
      data: JSON.stringify(listing),
    },
  });
}

export function openChat(router, listing, otherUser) {
  if (!listing || !otherUser) return;
  const listingId = (listing.id || listing._id || "").toString();
  const otherUserId = (otherUser.id || otherUser._id || "").toString();
  router.push({
    pathname: "/chat/[listingId]",
    params: {
      listingId,
      otherUserId,
      listingData: JSON.stringify(listing),
      otherUserData: JSON.stringify(otherUser),
    },
  });
}

export function openSellerProfile(router, sellerId) {
  if (!sellerId) return;
  router.push({
    pathname: "/seller/[id]",
    params: { id: sellerId.toString() },
  });
}
