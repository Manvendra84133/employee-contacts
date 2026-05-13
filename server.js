const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");

const Contact = require("./models/Contact");

const app = express();

app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/contact-app")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });

const storage = multer.diskStorage({

  destination: (req, file, cb) => {

    cb(null, "./public/uploads");

  },

  filename: (req, file, cb) => {

    const uniqueName =
      Date.now() + "-" + file.originalname;

    cb(null, uniqueName);

  },

});

const upload = multer({
  storage: storage,
});

app.get("/", async (req, res) => {

  const contacts = await Contact.find();

  res.render("home", { contacts });

});

app.get("/add-contact", (req, res) => {

  res.render("add-contact");

});

app.post(
  "/add-contact",
  upload.single("profileImage"),
  async (req, res) => {

    await Contact.create({

      first_name: req.body.first_name,

      last_name: req.body.last_name,

      age: req.body.age,

      email: req.body.email,

      phone: req.body.phone,

      address: req.body.address,

      profileImage: req.file.filename,

    });

    res.redirect("/");

  }
);

app.get("/show-contact/:id", async (req, res) => {

  const contact = await Contact.findById(
    req.params.id
  );

  res.render("show-contact", { contact });

});

app.get("/update-contact/:id", async (req, res) => {

  const contact = await Contact.findById(
    req.params.id
  );

  res.render("update-contact", { contact });

});

app.post(
  "/update-contact/:id",
  upload.single("profileImage"),
  async (req, res) => {

    const updatedData = {

      first_name: req.body.first_name,

      last_name: req.body.last_name,

      age: req.body.age,

      email: req.body.email,

      phone: req.body.phone,

      address: req.body.address,

    };

    if (req.file) {

      updatedData.profileImage =
        req.file.filename;

    }

    await Contact.findByIdAndUpdate(
      req.params.id,
      updatedData
    );

    res.redirect("/");

  }
);

app.get("/delete-contact/:id", async (req, res) => {

  await Contact.findByIdAndDelete(
    req.params.id
  );

  res.redirect("/");

});

app.listen(1300, () => {

  console.log(
    "Server is running on http://localhost:1300"
  );

});