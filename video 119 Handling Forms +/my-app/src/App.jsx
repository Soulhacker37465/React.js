import { useState } from 'react'
import './App.css'
import { useForm } from "react-hook-form"

function App() {
   const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm()

  const delay = (d)=>{
    return new Promise((resolve, reject)=>{
      setTimeout(() => {
        resolve()
      }, d * 1000);
    })
  }
  const onSubmit = async (data) => {
    // await delay(2)
    let r = await fetch("http://localhost:3000/", {method: "POST", body: JSON.stringify(data)})
    let res = await r.text()
     console.log(data, res)
    //  if(data.username !== "shivam"){
    //   setError("myform",{ message: "Your form is not in good order"})
    //  }
  }

  return (
    <>
    {isSubmitting && <div>Loading.......</div>}
      <div className="container">
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <input placeholder="username" {...register("username" , {required: {value: true, message: "this is required to be fill "}, minLength:{value: 6, message: "required min length is 3 "}, maxLength: {value: 12, message: "required min length is 12 "}} )} type="text" />
          <br />
          {errors.username && <div> {errors.username.message} </div> }
          <input placeholder="password" {...register("password" , {minLength:{value: 8, message: "required min length is 8 "}})} type="password" />
          {errors.password && <div> {errors.password.message} </div> }
          <br />
          <input disabled={isSubmitting} type="submit" value="Submit" />
          {errors.myform && <div> {errors.myform.message} </div>}
        </form>
      </div>
    </>
  )
}

export default App
