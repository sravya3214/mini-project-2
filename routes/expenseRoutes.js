const express=require("express");
const router=express.Router();


const {
addExpense,
getExpense
}=require("../controllers/expenseControllers");


const auth=require("../middleware/authMiddleware");


router.post("/add",auth,addExpense);

router.get("/",getExpense);


module.exports=router;