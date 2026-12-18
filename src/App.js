
import './index.css';
import Employee from './components/Employee';
import { useState } from 'react';
import {v4 as uuidv4 } from 'uuid'
import AddEmployee from './components/AddEmployee';
import EditEmployee from './components/EditEmployee';

function App() {
  const [role,setRole] = useState('dev')
  const [employees, setEmployees] = useState([
   {
    id:1,
    name: "wedia",
    role: "Dev",
    img: "https://images.pexels.com/photos/13302171/pexels-photo-13302171.jpeg"
   },
   {
    id:2,
     name: "saud",
    role: "intern",
    img: "https://images.pexels.com/photos/13302171/pexels-photo-13302171.jpeg"
   },
   {
    id:3,
     name: "amir",
    role: "Intern",
    img: "https://images.pexels.com/photos/13302171/pexels-photo-13302171.jpeg"
   },
   
  ])
//function to update existing employee
  function updateEmployee(id,newNAme,newRole){
    
    const updatedEmployee = employees.map((employee)=>{
      if(id === employee.id){
        return {...employee, name:newNAme, role:newRole }
      }
      return employee
    })
    setEmployees(updatedEmployee)
  }
  //function to create a new employee
  function NewEmployee(img,name,role){
    const newEmployee = {
      id:uuidv4(),
      name:name,
      role:role,
      image:img,
    }
    setEmployees([...employees,newEmployee])
  }
  const showEmployees = true
  return (
   
    <div className="App">
       {showEmployees ? (
        <>
        <input type='text' onChange={(e)=>{
          console.log(e.target.value)
          setRole(e.target.value )
        }}/>
        <div className='flex flex-wrap justify-center'>
          { employees.map((employee) => {
            const editEmployee = (
                <EditEmployee 
                  id={employee.id}
                  name={employee.name} 
                  role={employee.role}
                  updateEmployee={updateEmployee}
              />
            )
            return (
              <Employee
               key={employee.id}
               id={employee.id}
               name={employee.name} 
               role={employee.role}
               img={employee.img}
               editEmployee={editEmployee}
              />
            );
          })}
         
       </div>

       <AddEmployee NewEmployee={NewEmployee}/>
      </>
     
    ):(
      <p>You can not see the employees</p>
    )}
      
        
    </div>
  );
}

export default App;
