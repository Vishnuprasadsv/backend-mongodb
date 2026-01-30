import { Router } from "express";
import { db } from "../db.js";
import { ObjectId } from "mongodb";

const router=Router();

router.get('/',async(req,res) => {
    const movies = await db.collection('movies').find({}).limit(5).toArray();
    res.json(movies);
});

router.get("/:id",async(req,res) => {
    const id = req.params.id;
    const movie = await db.collection("movies").find({_id:new ObjectId(id)}).toArray();
    res.json(movie);
})

export default router;
