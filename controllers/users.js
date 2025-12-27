const User = require("../models/user");

module.exports.signupForm = (req, res) => {
  res.render("../views/users/signup.ejs");
}

module.exports.signup = async (req, res) => {
    try {
      const { username, email, password } = req.body;
      const user = new User({ username, email });
      const registeredUser = await User.register(user, password);
      req.login(registeredUser, (err) => {
        if (err) return next(err);
        req.flash("success", "Welcome to Luxora !");
        res.redirect("/listings");
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect("/signup");
    }
  }

module.exports.loginForm = (req, res) => {
  res.render("../views/users/login.ejs");
}

module.exports.login = async (req, res) => {
    req.flash("success", "Welcome back !");
    console.log("Redirecting to: " + (res.locals.redirectUrl || "/listings"));
    res.redirect(res.locals.redirectUrl || "/listings");
  }

module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "You have been logged out successfully!");
    res.redirect("/listings");
  });
}