import express from 'express';
import router from './routes/moviesRouter.js';
import { dbfunction } from './db.js';



const app = express();
const PORT = 5000;


app.get('/', (req,res) => {
    res.send("Hi from express");
})

app.use('/movies',router);


dbfunction();
app.listen(PORT, () => {
    console.log(`app is running at port:${PORT}`);
    
})