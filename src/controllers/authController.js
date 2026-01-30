import { authModel } from "../models/authModel";

export const authController = {
  login(username, password) {
    if (
      username === authModel.user.username &&
      password === authModel.user.password
    ) {
      localStorage.setItem("loggedIn", "true");
      return true;
    }
    return false;
  },

  logout() {
    localStorage.removeItem("loggedIn");
  }
};
