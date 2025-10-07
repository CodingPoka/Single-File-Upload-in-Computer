


const express=require('express');
const app=express();
const port=3000;
const multer  = require('multer');

app.use(express.json());
app.use(express.urlencoded({extended:true}));


//here by using it we will store the file in local computer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    //here upploads is the folder name where we want to store the file
    cb(null, 'uploads')
  },
  //here filename is the name of the file
  filename: function (req, file, cb) {
     const name=Date.now() + "_" + file.originalname;
    cb(null, name)
  }
})

const upload = multer({ storage: storage })

app.post("/fileUpload", upload.single("image"), (req, res) => {
    res.status(200).json({
    message: "File Uploaded Successfully",
    fileName: req.file.filename
  });
})

app.get("/", (req, res) => {
    res.send(`<h1>Welcome to Home Route</h1>`);
});


app.listen(port,()=>{
    console.log(`Server is running sucessfully at http://localhost:${port}`);
});