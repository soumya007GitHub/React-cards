import React, { useState } from 'react'
import jobs from "./data.js";
import Card from './Card.jsx';
import "./App.css";

const App = () => {
  const divStyle = {
    width: "100%",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))"
  };
  const [allJobs, setAllJobs] = useState(jobs);
  
  const handleSave = (id) => {
  setAllJobs((prevJobs) =>
    prevJobs.map((job) =>
      job.id === id ? { ...job, saved: !job.saved } : job
    )
  );
}

const handleApply = (id)=>{
  setAllJobs((prevJobs)=>{
    return prevJobs.map((prev)=> prev.id === id? {...prev, applied: !prev.applied} : prev
  )
  });
}
  return (
    <div className="container" style={divStyle}>
    {allJobs.map((job)=>{
      return <Card key={job.id} jobDetails={job} saveAction={handleSave} applyAction={handleApply}/>
    })}
    </div>
  )
}
export default App