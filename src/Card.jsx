import React from 'react';
import "./Card.css";
import { Bookmark, BookmarkCheck } from 'lucide-react';

const Card = ({ jobDetails, saveAction, applyAction }) => {
    return (
        <div className="card">
            <div className='top'>
                <div className='img-container'>
                    <img src={jobDetails.img} alt={jobDetails.company} />
                </div>
                <button onClick={
                    () => {
                        saveAction(jobDetails.id);
                    }
                } style={jobDetails.saved ? { backgroundColor: '#000', color: "#fff" } : {}}>
                    {jobDetails.saved ? "Saved" : "Save"}
                    {jobDetails.saved ? <BookmarkCheck size={18} color="#fff" /> : <Bookmark size={18} />}
                </button>
            </div>
            <div className='middle'>
                <h4>{jobDetails.company}</h4>
                <span className="posted">{jobDetails.posted}</span>
                <h3>{jobDetails.role}</h3>
                <div className="tags">
                    {
                        jobDetails.tags.map((role) => {
                            return (<span key={role} className="tag">
                                {role}
                            </span>);
                        })
                    }
                </div>
            </div>
            <div className='bottom'>
                <div>
                    <h3>{jobDetails.salary}</h3>
                    <span className="location">{jobDetails.location}</span>
                </div>
                <button onClick={
                    () => {
                        applyAction(jobDetails.id)
                    }
                } style={jobDetails.applied ? { backgroundColor: 'green', color: "white" } : {}}>
                {jobDetails.applied ? "Applied" : "Apply"}
                </button>
            </div>
        </div>
    )
}

export default Card