import { useState } from 'react'

import './App.css'
import FirstForm from './forms/FirstForm'
import SecondForm from './forms/SecondForm'
import ThirdForm from './forms/ThirdForm'

function App() {
  
  const [step,setStep] = useState(0)
  const [formData,setFormData] = useState({
    firstName:'',
    lastName:'',
    email:'',
    phoneNumber:'',
    experience:'',
    company:'',
  })
  

  function handleFirstForm(data){
    
    setFormData(prev => ({...prev,firstName:data.firstName,lastName:data.lastName,email:data.email,phoneNumber:data.phoneNumber}))
    
    setStep(1)
  }
  function handleSecondForm(data){
    setFormData(prev => ({...prev,experience:data.experience,company:data.company}))
    setStep(2)
  }
  function handlePreviousSteps(){
   
    if(step > 0)
    setStep(prev => prev - 1)
    
  }
  const hasPrevious = step === 0 ? false : true
  
  
  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
    <div className="w-full max-w-md">
      {step === 0 && <FirstForm data={formData} handleFirstForm={handleFirstForm}/>}
      {step === 1 && <SecondForm data={formData} handleSecondForm={handleSecondForm}/>}
      {step === 2 && <ThirdForm data={formData}/>}
      <button className="btn btn-outline w-full mt-4" disabled={!hasPrevious} onClick={handlePreviousSteps}>Previous Step</button>
    </div>
  </div>
  )
  
}

export default App
