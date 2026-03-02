const mongoose = require("mongoose");
mongoose
  .connect(process.env.collectionString)
  .then(() => {
    console.log("Successfully connected to mongoDB");
  })
  .catch((err) => {
    console.log(err);
  });
