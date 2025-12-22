const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const foodRoutes = require("./routes/food.routes");
const foodPartnerProfileRoutes = require(
  "./routes/foodPartnerprofile.routes"
);

const app = express();

app.use(
  cors({
    origin: "https://zomato-clone-ochre-omega.vercel.app",
    credentials: true,
  })
);


app.use(express.json());
app.use(cookieParser());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/foodpartner", foodPartnerProfileRoutes);



app.get("/", (req, res) => {
  res.send("Hello from App");
});

module.exports = app;
