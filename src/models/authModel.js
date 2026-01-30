export const authModel = {
  user: {
    username: "admin",
    password: "1234"
  },

  isAuthenticated() {
    return localStorage.getItem("loggedIn") === "true";
  }
};
