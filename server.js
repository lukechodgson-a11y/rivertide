
const express = require("express");
const fetch = require("node-fetch");
const app = express();

app.use((req,res,next)=>{
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

app.get("/api/river/ironbridge", async (req,res)=>{
  try{
    const r = await fetch("https://riverlevels.uk/dee-aldford-ironbridge-dee/data/json/10");
    const text = await r.text();
    res.type("application/json").send(text);
  } catch(e){
    res.json({error:"river fetch failed"});
  }
});

app.get("/api/tides/chester", async (req,res)=>{
  try{
    const r = await fetch("https://www.tidetimes.org.uk/api/tides/chester.json");
    const j = await r.json();
    res.json(j);
  } catch(e){
    res.json({error:"tide fetch failed"});
  }
});

const port = process.env.PORT || 3000;
app.listen(port, ()=> console.log("rivertide proxy running on "+port));
