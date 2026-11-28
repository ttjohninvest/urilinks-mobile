const path = require("path");
const express = require("express");
const app = express();
const publicPath = path.join(__dirname, "..", "public");

const { createProxyMiddleware } = require("http-proxy-middleware");

app.use(
  "/__/auth",
  createProxyMiddleware({
    //target: "https://urilinks-2f721.firebaseapp.com",
    //target: "https://urilinks-development.firebaseapp.com",
    target: "https://urilinks-2f721.firebaseapp.com",
    changeOrigin: true,
    secure: true,
  })
);

// Serve public assets and the static termsandprivacy.html file.
app.use(express.static(publicPath));

// Public legal page does not require React or sign-in.
app.get("/termsandprivacy", (req, res) => {
  res.sendFile(path.join(publicPath, "termsandprivacy.html"));
});

// React routes continue to use the single-page app.
app.get("*", (req, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
