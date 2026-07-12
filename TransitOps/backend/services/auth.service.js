class AuthService {
  login() {
    return { success: true };
  }
}

module.exports = new AuthService();
