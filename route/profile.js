const express = require("express");
 
const router = express.Router();

// router.get("/home", (req, res)=> {
//     const location = req.query.location;
//     const name = req.query.name;
//     const country = req.query.country;
//     res.send(`This is route;<br/> Location: ${location}, Name: ${name}, Country: ${country}`);
// });
router.get("/:id/education/:education/address/:address/country/:country", (req, res)=> {
    // console.log("Whoa! Express is running!");
    const id = req.query.id;
    const education = req.query.education;
    const address = req.query.address;
    const country = req.query.country;
    res.send(`This is dynamic route;<br/> Id: ${id}, Education: ${education}, Address: ${address}, Country: ${country}`);
});


router.get("user/:id", (req, res) => {
    const userId = req.params.id;
    res.send(`This is example of dynamic route; Hello User ${userId}`);
})




module.exports = router;