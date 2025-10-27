import express from "express"
import employees from "#db/employees";
const app = express();

app.route("/").get((req,res)=>{
    res.send("Hello employees!")

})
app.route("/employees").get((req,res)=>{
    res.send(employees);

})
// get random employee//
app.route("/employees/random").get((req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  const randomEmp = employees[randomIndex];
  

 
  res.status(200).json(randomEmp);
});

app.route("/employees/:id").get((req,res)=>{
    const { id } = req.params;

   const singleEmp = employees.find(employees => employees.id === parseInt(id));

   if (!singleEmp){
    return res.status(404).send("This should 404 with a message if there is no employee with that id.")
   };
   res.status(200).json(singleEmp);
})


export default app;