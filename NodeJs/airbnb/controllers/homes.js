// Local Modules
const Home = require("../models/home");

exports.getAddHome = (req, res, next) => {
  res.render("addHome", { pageTitle: "airbnb | Add Home" });
};

exports.postAddHome = (req, res, next) => {
  const { houseName, price, location, rating, photoUrl } = req.body;
  const home = new Home(houseName, price, location, rating, photoUrl);
  home.save();
  res.render("homeAdded", { pageTitle: "Home Added Successfully" });
};

exports.getHomes = (req, res, next) => {
  const registeredHomes = Home.fetchAll();
  res.render("home", { registeredHomes, pageTitle: "airbnb | Home" });
};
