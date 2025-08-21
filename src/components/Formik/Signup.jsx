import React from 'react'
import { useFormik } from 'formik';
import * as yup from 'yup';


// name, email, password
const Signup = () => {
    // const [name, setName] = useState("");
    // const [email, setEmail] = useState("");
    // const [password, setPassword] = useState("");

    const formik = useFormik({
        initialValues : {
            name : '',
            email : '',
            password : ''
        },
        validationSchema : yup.object({
            name:yup.string().min(2, "name must have atleast 2 characters").required(),
            email:yup.string().email().required(),
            password:yup.string().min(6, "password must have atleast 6 characters").required(),
        }),
        onSubmit: (values, {resetForm}) => {
            console.log(values);
            resetForm({values: ""});
        },
    });

    const renderNameError = formik.touched.name && formik.errors.name && <span style={{color:"red"}}>{formik.errors.name}</span>
    const renderEmailError = formik.touched.email && formik.errors.email && <span style={{color:"red"}}>{formik.errors.email}</span>
    const renderPasswordError = formik.touched.password && formik.errors.password && <span style={{color:"red"}}>{formik.errors.password}</span>

    // const handleNameChange = (e) =>{
    //     setName(e.target.value);
    // }
    // const handleEmailChange = (e) =>{
    //     setEmail(e.target.value);
    // }
    // const handlePasswordChange = (e) =>{
    //     setPassword(e.target.value);
    // }
    // const handleSubmit = (e) =>{
    //     e.preventDefault();
    //     const newUser = {
    //         name, email, password,
    //     };
    //     console.log(newUser);

    // }
  return (
    <div>
        <h1>User Signup</h1>
        <form onSubmit={formik.handleSubmit}>
           <div>
            <label htmlFor="name">Name:</label>
            <input type="text" name="name" id="name" value={formik.values.name} onChange={formik.handleChange} required />
            <br />
            {renderNameError}
           </div>
           <div>
            <label htmlFor="email">Email:</label>
            <input type="email" name="email" id="email" value={formik.values.email} onChange={formik.handleChange} required />
            <br />
            {renderEmailError}
           </div>
           <div>
            <label htmlFor="password">Password:</label>
            <input type="password" name="password" id="password" value={formik.values.password} onChange={formik.handleChange} required />
            <br />
            {renderPasswordError}
           </div>
           <button type='submit'>Signup</button>
        </form>
    </div>
  )
}

export default Signup