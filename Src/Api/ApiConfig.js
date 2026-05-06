const apiConfig = {
  base_Url: 'https://srirudraapi-test.codefactstech.com/api/',
  // base_Url: 'https://srirudra-api-dev.codefactstech.com/api/',
  emaillogin: (email, password) => `Login/${email}/${password}/PoojariLogin`,

  emaillog: (email, password) => `Login/${email}/${password}/Userlogin`,

  product_bycatId1: (categoryId, subcategoryId) =>
    `SubCategories/${categoryId}/flag?subcategoryId=${subcategoryId}`,
  product_bycatId: categoryId => `Products/${categoryId}/flag`,
  upload: `Upload/`,
  BillingAddressTypes: `BillingAddressTypes`,
  getAddresses_ByuserId: userId => `BillingAddresses/${userId}/flag`,
  deleteCart_ById: id => `Carts/${id}/delete`,
  get_ByuserId: userId => `Carts/${userId}/flag`,
  dash_Board: userId => `DashboardWeb?countryCode=1&userId=${userId}`,
  bannerImages: 'Uploads/AdvBanners/',
  deleteCart_ById: cartId => `Carts/${cartId}/delete`,
  postOrders: `Orders`,
  getFavourites_ByUserId: userId => `Favourites/${userId}/flag`,
  postRequest_ByUserId: mobileNumber =>
    `Login/${mobileNumber}/1?notificationToken=iugyuhv`,
  postUser_ByID: id => `Users/${id}`,
  deleteFavourites_ById: id => `Favourites/${id}/Delete`,
  getOffers: userId => `Offers/${userId}/flag`,
  post_Favorite: `Favourites`,
  deleteFavourites_ById: id => `Favourites/${id}/Delete`,
  cancelOrder_ById: id => `CancelOrderApprovals`,
};

export default apiConfig;
