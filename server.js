import express from "express";
import session from "express-session";


const app = express();

app.use(session({
    secret: "mySecretKey",     // used to sign the session ID cookie
    resave: false,             // don't save session if unmodified
    saveUninitialized: false,  // don't create session until something stored
    cookie: { secure: false }  // set to true if HTTPS
}));

// make public folder accessible
app.use(express.static("public"));


app.get("/api/setsession", (req, res) => {
    req.session.username = "peter" // just for demonstration
    req.session.role = "teacher" // just for demonstration
    res.json({ message: "Session set" });
});

app.get("/api/destroysession", (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ message: "Destroy failed" });
    res.clearCookie("connect.sid", { path: "/", httpOnly: true });
    res.json({ message: "Session destroyed" });
  });
});

app.get("/api/session-info", (req, res) => {
    res.json({
        username: req.session.username || 0,
        role: req.session.role || 0,
        sessionID: req.sessionID,  // optional: useful for debugging
    });
});

app.listen(3000);
