import express from "express"
import fs from "fs/promises"

const app =express()
app.use(express.json())
// task1
// app.post("/home", async (req, res)=> {
//    const data =  await fs.readFile("./user.json",  "utf8" )
// const users = JSON.parse(data)
// if (users.some(user=>{
//  return req.body.email ==user.email
// })==true) {
//     res.write("email aready exsist");
//     res.end(" email is exist")
// }
// else

//  {
//     users.push(req.body)  
    
//     await fs.writeFile("./user.json",JSON.stringify(users) 
// )
// res.end("email add ")
// }}
// )

//  app.listen(1616, ()=> {
   

//     console.log("server is log")
// })
// task2
// app.patch("/user/:id", async (req, res)=> {
//     const data =  await fs.readFile("./user.json",  "utf8" )
//    const users = JSON.parse(data)
//     const index = users.findIndex(user => user.id == req.params.id)
//     if (index == -1) {

//     res.end("user doesn't exist")
// }
// else {
//     if (req.body.name) {
//     users[index].name = req.body.name
// }
// if (req.body.age) {
//     users[index].age = req.body.age
// }
// if (req.body.email) {
//     users[index].email = req.body.email

// }

    
//      await fs.writeFile("./user.json",JSON.stringify(users) 
//  )
//  res.end("user age is updata  ")
// }
// })
// task3
// app.delete("/user/:id?", async(req, res)=>{
//     const data =  await fs.readFile("./user.json",  "utf8" )
//    const users = JSON.parse(data)
//    const id = req.params.id || req.body.id
//     const index = users.findIndex(user => user.id == id)
//     if(index > -1){
//         users.splice(index, 1)
//         await fs.writeFile("./user.json",JSON.stringify(users) )
//     res.end("delet")

//     }
//     else{
//         res.end("user id is not defined")

//     }
// })
// task4
// app.get("/user",async (req,res) => {

//     const data =  await fs.readFile("./user.json",  "utf8" )
//     const users = JSON.parse(data)
//     const foundUser = users.find(user => user.name == req.query.name)
// if(foundUser!=undefined){
//     res.end(JSON.stringify(foundUser))
// }
// else{
//     res.end("user name is not found")
// }
// })
// task5
// app.get("/user",async (req,res) => {
    
//     const data =  await fs.readFile("./user.json",  "utf8" )
//       const users = JSON.parse(data)
//       res.end(JSON.stringify(users))
//     })
// task6
// app.get("/user", async (req, res)=> {
//     const data =  await fs.readFile("./user.json",  "utf8" )
//       const users = JSON.parse(data)
//       const filters = users.filter(user=>user.age >= req.query.age )
//       if(filters.length > 0){
//     res.end(JSON.stringify(filters))
// }
// else{
//     res.end("no user found")
// }
//     })
// task7
app.get("/user/:id",async (req, res)=>{
    const data =  await fs.readFile("./user.json",  "utf8" )
   const users = JSON.parse(data)
const foundUser = users.find(user => user.id == req.params.id)
if (foundUser!=undefined) {
    res.end(JSON.stringify(foundUser))
}
else {
    res.end("The user doesn't exist in any existence. I'm sorry, but luckily, this user isn't like you. You exist in life, and warriors don't choose to exist here. I'm sorry, but I'm very sad.")
}
})