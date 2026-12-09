const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config();
console.log("DB_PATH loaded:", !!process.env.DB_PATH);

// Core Module
const path = require('path');

// External Module
const express = require('express');
const session = require('express-session');
const multer = require('multer')
const MongoDBStore = require('connect-mongodb-session')(session);


const DB_PATH = process.env.DB_PATH;

//Local Module
const storeRouter = require("./routes/storeRouter")
const hostRouter = require("./routes/hostRouter")
const authRouter = require("./routes/authRouter")
const rootDir = require("./utils/pathUtil");
const errorsController = require("./controllers/errors");
const { default: mongoose } = require('mongoose');



const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

const store = new MongoDBStore({
  uri: DB_PATH,
  collection: 'sessions'
});
store.on("error", function(error) {
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const fileFilter = (req, file, cb) =>{
  if(file.mimetype == 'image/png' || file.mimetype == 'image/jpeg'){
    cb(null, true);
  }else{
    cb(null, false);
  }
}

const multerOption = {
 storage: storage,
  fileFilter: fileFilter
};

app.use(express.urlencoded({ extended: true }));

app.use(multer(multerOption).single('photo'));

app.use(session({
  secret: "KnowledgeGate AI with Complete Coding",
  resave: false,
  saveUninitialized: false,
  store: store,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24
  }
}));

app.use((req, res, next) => {
   req.isLoggedIn = req.session.isLoggedIn;
  next();
});
app.use(authRouter)
app.use(storeRouter);
app.use("/host", (req, res, next) => {
  if (req.isLoggedIn) {
    next();
  } else {
    res.redirect("/login");
  }
});
app.use("/host", hostRouter);

app.use(express.static(path.join(rootDir, 'public')));
app.use("/uploads",express.static(path.join(rootDir, 'uploads')));
app.use("/host/uploads",express.static(path.join(rootDir, 'uploads')));
app.use("/homes/uploads",express.static(path.join(rootDir, 'uploads')));

app.use(errorsController.pageNotFound);

const PORT = 3004;

mongoose.connect(DB_PATH).then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
  });
}).catch(err => {
  console.log('Error while connecting to Mongo: ', err);
});