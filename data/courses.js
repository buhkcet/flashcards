/* Courses and exams shown on the home screen, in this order.
   To add an exam: make its data file in this folder (see HOW-TO-ADD.md), then add a line under its course here.

   course: id   short, lowercase, no spaces (used in links and saved progress)
           code shown as the heading, e.g. "Materials 2"
           name optional full course name
   exam:   id   short, lowercase, no spaces
           name shown on the home screen, e.g. "Midterm 2"
           file path to the exam's data file */
FC.courses([
  {id:"materials2", code:"Materials 2", name:"", exams:[
    {id:"midterm1", name:"Midterm 1", file:"data/materials2-midterm1.js"},
    {id:"midterm2", name:"Midterm 2", file:"data/materials2-midterm2.js"},
    {id:"final", name:"Final exam", file:"data/materials2-final.js"}
  ]},
  {id:"fluids2", code:"Fluid Dynamics 2", name:"", exams:[
    {id:"midterm1", name:"Midterm 1 · Part 1", file:"data/fluids2-midterm1.js"},
    {id:"final", name:"Final exam · Part 1", file:"data/fluids2-final.js"}
  ]},
  {id:"pm", code:"Project Management", name:"MECH 3170", exams:[
    {id:"final", name:"Final exam · Part 1", file:"data/pm-final.js"}
  ]}
]);
