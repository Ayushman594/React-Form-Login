import { useForm } from "react-hook-form";

import { useNavigate } from "react-router-dom";

const Login = () => {
  const { register,handleSubmit, formState: { errors } } = useForm();
  const navigate=useNavigate();

   const onSubmit = (data) => {
    if(data.email=="ayushmanchoudhary43@gmail.com" && data.password=="pass@123"){
    navigate('/dashboard');
    }
    else{
     alert("Password or email is incorrect ! Try again")
     navigate('/login')
    }
  };
  return (
    <>
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>Login</h3>
      <div>Email:<input className="Email-input" {...register("email", { required: "This field is required",pattern:{
        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
        message: "Invalid email address"
      } })}/></div>
      {errors.email && (
        <div className="red">
          {errors.email.message}
        </div>
      )}
      <div>Password:
      <input
        {...register("password", {
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Password must be at least 6 characters",
          },
        })} 
      /></div>
      {errors.password && (
        <div className="red">
          {errors.password.message}
        </div>
      )}

      <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default Login;
