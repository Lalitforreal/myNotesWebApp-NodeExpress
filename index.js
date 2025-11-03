const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

//parse
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.set('view engine', 'ejs');

//for public static files/front end code and connecting css js to
app.use(express.static(path.join(__dirname,'public')));

// ejs(html with js functionality) main page
app.get('/', function(req,res){
    fs.readdir(`./files`,function(err,files){
        res.render("index", {files : files});
    })
})

//create
app.post('/create', function(req,res,next){
    console.log(req.body);
    fs.writeFile(`./files/${req.body.title.split(" ").join('')}.txt`, req.body.details, function(err){
        res.redirect('/'); //file create hote hi vapas main page ke route pe chale jaoge
    });
});


//show
app.get('/file/:filename',function(req,res){
    fs.readFile(`./files/${req.params.filename}`, "utf-8", function(err, filedata){
        res.render('show',{filename:req.params.filename, filedata :filedata});//just like index.ejs
    }); //want to read it in english so utf-8 if you dont do so data will be sent in buffer(not readable)
})


//now to set the new name we changed the form action in edit.ejs /edit and post
//this runs when edit TITLE form is submitted
app.post('/edit',function(req,res,next){
    fs.rename(`./files/${req.body.prev}`,`./files/${req.body.new}`, function(err){
        res.redirect('/'); //when no error and renamed
    })
})

//add the edit link in index.ejs and then
app.get('/edit/:filename',function(req,res){
    //edit functionality of the notes
    fs.readFile(`./files/${req.params.filename}`, "utf-8",function(err,filedata){
        res.render('edit',{filename : req.params.filename, filedata: filedata}); //render's edit page
    })
})


//for updating the content
app.post('/update', function(req,res){
    fs.writeFile(`./files/${req.body.filename}`, req.body.details, function(err){
        if (err) return res.send("Error updating file");
        res.redirect(`/file/${req.body.filename}`);
    });
});


app.listen(3000);
