import React from 'react'
import {Formik,useFormik } from 'formik'
import * as Yup from 'yup';

 function Form(){
    var[employeedata,setemployee]=React.useState([]);
    const Employeedetails=useFormik({
        initialValues:{
            name:"",
            id:"",
            projectid:"",
            land:"",
            location:"",
            languages:[],
            profile:null,
            comments:"",
        },
        
        validationSchema:Yup.object({
             name:Yup.string().required("Please Enter the associate name")
             .matches(/^[A-Za-z]+$/,{message:"Accepts only alphabets and spaces"})
             .min(5,"minimum 5 characters accepted").max(30,"Maximum 30 characters accepted"),

             id:Yup.string().required("Please Enter the Associate id")
             .matches(/^\d+$/,"Invalid Associate id")
             .length(6, "Associate ID must be exactly 6 digits"),


              projectid:Yup.string().required("Please Enter the project Id")
              .matches(/^[A-Za-z0-9]{12}$/,"Invalid Project id"),
               location:Yup.string().required("Please Enter the location"),
               languages:Yup.array().min(5,"Please select min 5 skills"),
        
               profile:Yup.mixed().required("Please upload profile picture"),
                comments:Yup.string().required("Please Enter comments"),
        }),
        onSubmit:((values,{resetForm})=>{
            setemployee([...employeedata,values]);
            resetForm();
            document.getElementById("id2").style.display="block"
             alert("submitted");
            //  console.log(values);
            
        })

    })
        return(
        <>
        <form onSubmit={Employeedetails.handleSubmit}  style={{marginLeft:"50px",backgroundColor:"pink"}}className='mx-auto p-3'>
        <h1>Form Validation</h1>
        <input type="text" placeholder="Associate Name" {...Employeedetails.getFieldProps('name')} size="90"  style={(Employeedetails.touched.name && Employeedetails.errors.name) ?{border:"2px solid red"}:{}} />
        <br/>
        {Employeedetails.touched.name && Employeedetails.errors.name && (
         <div style={{ color: "red" }}>{Employeedetails.errors.name}</div>
         )}
        <br/>
        <input type="text"  placeholder="Associate Id"  {...Employeedetails.getFieldProps('id')} size="90"  style={(Employeedetails.touched.id&&Employeedetails.errors.id)?{border:"2px solid red"}:{}}/>
        <br/>
        {Employeedetails.touched.id&&Employeedetails.errors.id&&<div style={{color:"red"}}>{Employeedetails.errors.id}</div>}
        <br/>
        <input type="text"  placeholder="Project ID" {...Employeedetails.getFieldProps('projectid')} size="90" style={(Employeedetails.touched.projectid&&Employeedetails.errors.projectid)?{border:"2px solid red"}:{}}/>
        <br/>
        {Employeedetails.touched.projectid&&Employeedetails.errors.projectid&&<div style={{color:"red"}}>{Employeedetails.errors.projectid}</div>}
        <br/>
        <input type="radio"  name="land" value="offshore"  onChange={Employeedetails.handleChange} />offshore &nbsp;&nbsp;
        <input type="radio"  name="land"  value="onshore" onChange={Employeedetails.handleChange} />onshore
        <br/>
        <br/>
        <select className="sel" {...Employeedetails.getFieldProps('location')} style={(Employeedetails.touched.location&&Employeedetails.errors.location)?{border:" 2px solid red"}:{}} >
           <option value="" disabled>Select Location</option>
             {Employeedetails.values.land === "offshore"&&
             <>
              <option value="chennai">Chennai</option>
              <option value="banglore">Banglore</option>
              <option value="hyderabad">Hyderabad</option>
               <option value="pune">Pune</option>
               <option value="Kochi">Kochi</option>
               </>
             }
             {Employeedetails.values.land === "onshore"&&
             <>
               <option value="us">US</option>
               <option value="non us">NOn US</option>
               </>
             }   

        </select>
        <br/>
        {Employeedetails.touched.location&& Employeedetails.errors.location &&<div style={{color:"red"}}>{Employeedetails.errors.location}</div> }
        <br/>
        	<input type="checkbox"  name="languages" value="HTML5cssjs" onChange={Employeedetails.handleChange}  />HTML5,CSS3,JS
         <input type="checkbox"    name="languages" value="angular"  onChange={Employeedetails.handleChange}   />Angular 8
          <input type="checkbox"  name="languages"  value="expressjs" onChange={Employeedetails.handleChange}  />Express JS
          
          <br/>
          <br/>
           
           <input type="checkbox"  name="languages"  value="sass" onChange={Employeedetails.handleChange}   />SASS
            <input type="checkbox"   name="languages" value="reactjs"  onChange={Employeedetails.handleChange} />REACT JS
             <input type="checkbox"   name="languages" value="nodejs" onChange={Employeedetails.handleChange}  />Node JS
            
         <br/>
         <br/>
          
          <input type="checkbox"   name="languages" value="es567"  onChange={Employeedetails.handleChange} />ES5,ES6,ES7...
           <input type="checkbox"   name="languages" value="vuejs"  onChange={Employeedetails.handleChange} />Vue JS
           <input type="checkbox"   name="languages" value="mongojs" onChange={Employeedetails.handleChange}  />MOngo DB
    
           <br/>
           <br/>
            
            <input type="checkbox"    name="languages"value="bootstrap"  onChange={Employeedetails.handleChange} />Bootstrap 4
            <input type="checkbox"  name="languages"value="typescript"  onChange={Employeedetails.handleChange} />TypeScript
            
            <br/>
            {Employeedetails.touched.languages&&Employeedetails.errors.languages&&<div style={{color:"red"}}>{Employeedetails.errors.languages}</div>}
            <br/>
        
        
            <p>Upload Profile</p>
            <div  id="file" style={(Employeedetails.touched.profile&&Employeedetails.errors.profile)?{border:" 2px solid red"}:{}}>
            
            <input type="file" name="profile"  onChange={(event) => {
                  Employeedetails.setFieldValue("profile", event.currentTarget.files[0])}} />
            </div>
            <br/>
            {Employeedetails.touched.profile&&Employeedetails.errors.profile&&<div style={{color:"red"}}>{Employeedetails.errors.profile}</div>}
            <br/>
            <textarea  rows={5} cols={93}   placeholder='Comments' {...Employeedetails.getFieldProps('comments')}></textarea>
            <br/>
             {Employeedetails.touched.comments&&Employeedetails.errors.comments&&<div style={{color:"red"}}>{Employeedetails.errors.comments}</div>}
            <br/>
            <button type="submit" className='btn btn-success'  disabled={!(Employeedetails.isValid && Employeedetails.dirty)}>Submit</button>&nbsp;
            <button type="reset" className='btn btn-danger' onClick={()=>{Employeedetails.resetForm()}}>Reset</button>

        


         </form>
         
         <br/>
         <br/>
         <table className='table table-bordered table-striped' style={{display:"none"}} id="id2">
            <thead>
                <tr className='table-dark'>
                <td>Associate Name</td>
                <td>Associate Id</td>
                <td>Project Id</td>
                <td>Land</td>
                <td>Location</td>
                <td>Languages</td>
                <td>Profile</td>
                <td>Comments</td>
                </tr>
            </thead>
            <tbody>
                {
                    employeedata.map((val,i)=>{
                        return (
                            <tr key={i}>
                                <td>{val.name}</td>
                                 <td>{val.id}</td>
                                  <td>{val.projectid}</td>
                                   <td>{val.land}</td>
                                    <td>{val.location}</td>
                                     <td>{val.languages.join(",")}</td>
                                      <td>{val.profile?.name}</td>
                                      <td>{val.comments}</td>
                            </tr>
                        )

                    })
                
                }
            </tbody>


            
         </table>
        </>
    )


 }
 export default Form;