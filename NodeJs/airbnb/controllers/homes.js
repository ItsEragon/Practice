exports.getAddHome = (req, res, next) => {
  res.render("addHome", { pageTitle: "airbnb | Add Home" });
};

exports.postAddHome = (req, res, next) => {
  console.log("Registration successful for:", req.body);
  registeredHomes.push(req.body);
  res.render("homeAdded", { pageTitle: "Home Added Successfully" });
};

exports.getHomes = (req, res, next) => {
  console.log(registeredHomes);
  res.render("home", { registeredHomes, pageTitle: "airbnb | Home" });
};
