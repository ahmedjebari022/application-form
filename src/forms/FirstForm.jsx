import React, { useEffect, useState } from 'react'

function FirstForm({data,handleFirstForm}) {
  
  const [formData,setFormData] = useState(data)
  const [errors,setErrors] = useState({})
  function handleFormChange(e){
    const {name,value} = e.target
    setFormData(prev =>({...prev,[name]:value}))
    
  }
  function handleSubmit(e){
    e.preventDefault()
    if(!isValid) return
    else handleFirstForm(formData)
  }
  useEffect(()=>{
    const next = {}
    if(formData.lastName && formData.lastName.match(/\d/))
      next.lastName = "Last name name must not contain numbers"
    if(formData.firstName && formData.firstName.match(/\d/))
      next.firstName = "First name must not contain numbers"
    if(formData.email && !formData.email.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/))
      next.email = "Email must contain @email.com"
    if(formData.phoneNumber && (!formData.phoneNumber.match(/\d/) || formData.phoneNumber.length < 9) )
      next.phoneNumber = "Phone Number must be 9 numbers"
    
    setErrors(next)
  },[formData])

    const isValid = 
    formData.firstName &&
    formData.lastName &&
    formData.email &&
    formData.phoneNumber &&
    Object.keys(errors).length === 0
  
  return (
    <div className="card bg-base-100 shadow-lg p-6 w-full max-w-md">
      <form onSubmit={e=>handleSubmit(e)}>
        <div className="form-control w-full max-w-xs mb-4">
          <label className="label">
            <span className="label-text">First name</span>
          </label>
          <input name='firstName' value={formData.firstName} type="text" onChange={(e)=> handleFormChange(e)} className="input input-bordered w-full"/>
          {errors.firstName && <div className="label"><span className="label-text-alt text-error">{errors.firstName}</span></div>}
        </div>
        
        <div className="form-control w-full max-w-xs mb-4">
          <label className="label">
            <span className="label-text">Last name</span>
          </label>
          <input name='lastName' type="text" value={formData.lastName} onChange={(e)=> handleFormChange(e)} className="input input-bordered w-full"/>
          {errors.lastName && <div className="label"><span className="label-text-alt text-error">{errors.lastName}</span></div>}
        </div>
        
        <div className="form-control w-full max-w-xs mb-4">
          <label className="label">
            <span className="label-text">Email</span>
          </label>
          <input name='email' type="text" value={formData.email} onChange={(e)=> handleFormChange(e)} className="input input-bordered w-full"/>
          {errors.email && <div className="label"><span className="label-text-alt text-error">{errors.email}</span></div>}
        </div>
       
        <div className="form-control w-full max-w-xs mb-4">
          <label className="label">
            <span className="label-text">Phone number</span>
          </label>
          <input name='phoneNumber' value={formData.phoneNumber} type="text" onChange={(e)=> handleFormChange(e)} className="input input-bordered w-full"/>
          {errors.phoneNumber && <div className="label"><span className="label-text-alt text-error">{errors.phoneNumber}</span></div>}
        </div>
        
        <button className="btn btn-primary w-full" disabled={!isValid}>Next</button>
      </form>
    </div>    
)
}

export default FirstForm