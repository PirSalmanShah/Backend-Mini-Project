require('dotenv').config()
const express = require('express')
const path = require('path')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const User = require('./models/user')
const Post = require('./models/post')
const cookieParser = require('cookie-parser')
const { default: mongoose } = require('mongoose')
const app = express()
const port = 3000

app.set('view engine', 'ejs')
app.use(cookieParser())
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
mongoose.connect(process.env.DATABASE_URL)
const session = (req,res,next)=>{
    let cookie = req.cookies.token;
    if(!cookie){
        return res.redirect('/')
    }
    try {
       
        let data = jwt.verify(cookie, process.env.JWT_SECRET);
        
       
        req.email = data.email;
        req.id = data.id;
        next(); 

    } catch (err) {
       
        console.error("Invalid token:", err.message);
        return res.redirect('/');
    }

}

app.get('/', (req, res) => {
    res.render('login')
})
app.get('/signup', (req, res) => {
    res.render('signup')
})

app.post('/signup/register', async (req, res) => {
    const { userName, email, password } = req.body;

    bcrypt.genSalt(10, function (err, salt) {
        bcrypt.hash(password, salt, async function (err, hash) {
            await User.create({ userName, email, password: hash })
        });
    });
    res.redirect('/')
})

app.post('/login' ,async (req, res) => {
    const { email, password } = req.body;
    let user = await User.findOne({ email });
    if (!user) {
        res.redirect('/')
    }
    bcrypt.compare(password, user.password, function (err, result) {
        if (result) {
            let token = jwt.sign({"email":email,"id":user._id}, process.env.JWT_SECRET)
            res.cookie('token', token)
            res.redirect('/home')
        }
        else{
            res.redirect('/')
        }
    });


})

app.get('/home',session, async (req, res) => {
    
    let user = await User.findOne({email:req.email})
    await user.populate("post");
    
    
    res.render('home',{'name':user.userName,'posts':user.post ,'id':user._id})
})

app.get("/home/like/:id",session, async (req,res)=>{
    let post = await Post.findOne({_id:req.params.id}).populate('user')

    if(post.likes.indexOf(req.id)===-1){
       post.likes.push(req.id);
    }
    else{
     post.likes.splice(post.likes.indexOf(req.id),1)
    }
    await post.save();
    res.redirect('/home')
})

app.post('/home/post',session, async (req, res) => {
    
    let user = await User.findOne({email:req.email})
    let post = await Post.create({
        user:user._id,
        content: req.body.content,
 })
    user.post.push(post._id);
    await user.save();
    
    
    
    res.redirect('/home')
})

app.get('/home/logout', (req, res) => {
    res.cookie('token','')
    res.redirect('/')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
