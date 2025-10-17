import React from 'react'

function ThirdForm({data}) {
  
  return (
    <div className="card bg-base-100 shadow-lg p-6 w-full max-w-md">
      <h2 className="card-title mb-4">Application Summary</h2>
      <div className="space-y-2">
        <p><strong>First name:</strong> {data.firstName}</p>
        <p><strong>Last name:</strong> {data.lastName}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Phone number:</strong> {data.phoneNumber}</p>
        <p><strong>Experience:</strong> {data.experience}</p>
        <p><strong>Company:</strong> {data.company}</p>
      </div>
      <button className="btn btn-success w-full mt-4">Submit Application</button>
    </div>
  )
}

export default ThirdForm