import React, { useEffect, useState } from 'react'

function SecondForm({data,handleSecondForm}) {
  const [formData,setFormData] = useState(data)

  const [errors,setErrors] = useState({})

  function handleInputChange(e){
    const {name,value} = e.target
    setFormData(prev=>({...prev,[name]:value}))
  }
  function handleFormSubmit(e){
    e.preventDefault()
    if(isValid) handleSecondForm(formData)
    else return
  }
  useEffect(()=>{
    const next = {}
    if (!formData.experience)
      next.experience= "this field is required"
    if(!formData.company)
      next.company = "this field is required"

    setErrors(next)

  },[formData])
  
  const isValid = Object.keys(errors).length === 0
  
  return (
    <div className="card bg-base-100 shadow-lg p-6 w-full max-w-md">
      <form onSubmit={(e)=>{handleFormSubmit(e)}}>
        <div className="form-control w-full max-w-xs mb-4">
          <label className="label">
            <span className="label-text">Experience</span>
          </label>
          <input value={formData.experience} name='experience' onChange={e => handleInputChange(e)} type="text" className="input input-bordered w-full"/>
          {errors.experience && <div className="label"><span className="label-text-alt text-error">{errors.experience}</span></div>}
        </div>
        <div className="form-control w-full max-w-xs mb-4">
          <label className="label">
            <span className="label-text">Company</span>
          </label>
          <input value={formData.company} name='company' onChange={e => handleInputChange(e)} type="text" className="input input-bordered w-full"/>
          {errors.company && <div className="label"><span className="label-text-alt text-error">{errors.company}</span></div>}
        </div>
       
        <button className="btn btn-primary w-full" disabled={!isValid}>Submit</button>
      </form>
    </div>
  )
}

export default SecondForm