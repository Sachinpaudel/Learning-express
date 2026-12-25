//creating a http server
//using exprress

const express = require("express");

const app = express();

// function sum(n) {
//     let ans = 0;
//     for(let i = 1; i<=n; i++){ 
//         ans = ans + i;
//     }
//     return ans;
// }


// //req is request and res is response
// app.get("/", function(req, res) {
//     const n = req.query.n;
//     const ans = sum(n);
//     res.send(`hi your ans is ${ans}`);
// })

// app.listen(3000);





const users = [{
    name: "john",
    kidneys: [{
        healthy: false,
        healthy: true, 
        healthy: true,
        healthy: false
    }]
}]

app.use(express.json());


// for get request most of the time we use query request ( the thing we include afer / in the http address)
app.get("/", function(req, res) {
    const johnKidneys = users[0].kidneys;
    const numberOfKidneys = johnKidneys.length;
    let numberOfHealthyKidneys = 0;
    for (let i = 0; i<johnKidneys.length; i++){
        if(johnKidneys[i].healthy){
            numberOfHealthyKidneys = numberOfHealthyKidneys + 1;
        }
    }

    const numberOfUnhealthyKidneys = numberOfKidneys - numberOfHealthyKidneys;
    res.json ({
        numberOfKidneys,
        numberOfHealthyKidneys,
        numberOfUnhealthyKidneys
    })
})



app.post("/", function(req, res) {

    const isHealthy = req.body.isHealthy;
    users[0].kidneys.push({
        healthy: isHealthy
    })
    res.json ({
        msg: "Done!"
    })
})


// before starting today revise the yesterdays concept of get and post and all the shits we have learned

app.put("/", function(req, res) {

})

app.delete("/", function(req, res) {

})

app.listen(3000);
