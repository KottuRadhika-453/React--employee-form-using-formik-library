import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import './App.css';

function Form() {
  const [employeedata, setemployee] = React.useState([]);
  const fileInputRef = React.useRef(null); 

  const Employeedetails = useFormik({
    initialValues: {
      name: "",
      id: "",
      projectid: "",
      land: "",
      location: "",
      languages: [],
      profile: null,
      comments: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("Please Enter the associate name")
        .matches(/^[A-Za-z]+$/, { message: "Accepts only alphabets and spaces" })
        .min(5, "minimum 5 characters accepted")
        .max(30, "Maximum 30 characters accepted"),
      id: Yup.string()
        .required("Please Enter the Associate id")
        .matches(/^\d+$/, "Invalid Associate id")
        .length(6, "Associate ID must be exactly 6 digits"),
      projectid: Yup.string()
        .required("Please Enter the project Id")
        .matches(/^[A-Za-z0-9]{12}$/, "Invalid Project id"),
      location: Yup.string().required("Please Enter the location"),
      languages: Yup.array().min(3, "Please select min 3 skills"),
      profile: Yup.mixed().required("Please upload profile picture"),
      comments: Yup.string().required("Please Enter comments"),
    }),
    onSubmit: (values, { resetForm, setFieldValue }) => {
  
    const profileData = values.profile;
    setemployee([...employeedata, { ...values, profile: profileData }]);
    setFieldValue("profile", null);
    if (fileInputRef.current) {
    fileInputRef.current.value = "";
     }
    resetForm({
    values: {
      ...Employeedetails.initialValues,
      profile: null 
    }
  });

  document.getElementById("id2").style.display = "block";
  alert("submitted");
}
  });

  return (
    <div className="center-wrapper">
      <form onSubmit={Employeedetails.handleSubmit} className="form-container">
        <h1>Employee Form</h1>

        <div className="form-group">
          <label>Associate Name</label>
          <input
            type="text"
            placeholder="Enter Associate Name"
            {...Employeedetails.getFieldProps('name')}
            style={(Employeedetails.touched.name && Employeedetails.errors.name) ? { border: "2px solid red" } : {}}
          />
          {Employeedetails.touched.name && Employeedetails.errors.name && <div style={{ color: "red" }}>{Employeedetails.errors.name}</div>}
        </div>

        <div className="form-group">
          <label>Associate ID</label>
          <input
            type="text"
            placeholder="Enter Associate ID"
            {...Employeedetails.getFieldProps('id')}
            style={(Employeedetails.touched.id && Employeedetails.errors.id) ? { border: "2px solid red" } : {}}
          />
          {Employeedetails.touched.id && Employeedetails.errors.id && <div style={{ color: "red" }}>{Employeedetails.errors.id}</div>}
        </div>

        <div className="form-group">
          <label>Project ID</label>
          <input
            type="text"
            placeholder="Enter Project ID"
            {...Employeedetails.getFieldProps('projectid')}
            style={(Employeedetails.touched.projectid && Employeedetails.errors.projectid) ? { border: "2px solid red" } : {}}
          />
          {Employeedetails.touched.projectid && Employeedetails.errors.projectid && <div style={{ color: "red" }}>{Employeedetails.errors.projectid}</div>}
        </div>

        <div className="form-group">
          <label>Land</label>
          <div className="radio-group">
            <label>
              <input type="radio" name="land" value="offshore" onChange={Employeedetails.handleChange} checked={Employeedetails.values.land === "offshore"} /> Offshore
            </label>
            <label>
              <input type="radio" name="land" value="onshore" onChange={Employeedetails.handleChange} checked={Employeedetails.values.land === "onshore"} /> Onshore
            </label>
          </div>
        </div>

        <div className="form-group">
          <label>Location</label>
          <select
            {...Employeedetails.getFieldProps('location')}
            style={(Employeedetails.touched.location && Employeedetails.errors.location) ? { border: "2px solid red" } : {}}
          >
            <option value="" disabled>Select Location</option>
            {Employeedetails.values.land === "offshore" && <>
              <option value="chennai">Chennai</option>
              <option value="banglore">Banglore</option>
              <option value="hyderabad">Hyderabad</option>
              <option value="pune">Pune</option>
              <option value="Kochi">Kochi</option>
            </>}
            {Employeedetails.values.land === "onshore" && <>
              <option value="us">US</option>
              <option value="non us">Non US</option>
            </>}
          </select>
          {Employeedetails.touched.location && Employeedetails.errors.location && <div style={{ color: "red" }}>{Employeedetails.errors.location}</div>}
        </div>

        <div className="form-group">
          <label>Skills</label>
          <div className="checkbox-group">
            {["HTML5,css,js", "angular", "expressjs", "Reactjs", "bootstrap", "mongodb"].map(skill => (
              <label key={skill}>
                <input type="checkbox" name="languages" value={skill} onChange={Employeedetails.handleChange} checked={Employeedetails.values.languages.includes(skill)} />
                {skill}
              </label>
            ))}
          </div>
          {Employeedetails.touched.languages && Employeedetails.errors.languages && <div style={{ color: "red" }}>{Employeedetails.errors.languages}</div>}
        </div>

        <div className="form-group">
          <label>Upload Profile</label>
          <input
            ref={fileInputRef} // 
            type="file"
            name="profile"
            accept="image/*"
            onChange={(event) => {
              const file = event.currentTarget.files[0];
              if (file) {
                Employeedetails.setFieldValue("profile", { file, preview: URL.createObjectURL(file) });
              }
            }}
          />
          {Employeedetails.touched.profile && Employeedetails.errors.profile && <div style={{ color: "red" }}>{Employeedetails.errors.profile}</div>}
        </div>

        <div className="form-group">
          <label>Comments</label>
          <textarea rows={5} {...Employeedetails.getFieldProps('comments')}></textarea>
          {Employeedetails.touched.comments && Employeedetails.errors.comments && <div style={{ color: "red" }}>{Employeedetails.errors.comments}</div>}
        </div>

        <div>
          <button type="submit" className='btn btn-success'>Submit</button>
          <button type="reset" className='btn btn-danger' onClick={() => { 
            Employeedetails.resetForm();
            if (fileInputRef.current) fileInputRef.current.value = ""; 
          }}>Reset</button>
        </div>
      </form>

      <div className="table-wrapper">
        <table className='table table-bordered table-striped' style={{ display: "none" }} id="id2">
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
            {employeedata.map((val, i) => (
              <tr key={i}>
                <td>{val.name}</td>
                <td>{val.id}</td>
                <td>{val.projectid}</td>
                <td>{val.land}</td>
                <td>{val.location}</td>
                <td>{val.languages.join(",")}</td>
                <td>{val.profile?.preview && <img src={val.profile.preview} alt="profile" style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover" }} />}</td>
                <td>{val.comments}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Form;


