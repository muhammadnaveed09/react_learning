import React from 'react'
import Card from './components/Card'
import User from './components/User'

const App = () => {

 
    const arr = [
            {
              "brandLogo": "https://cdn.simpleicons.org/google",
              "company": "Google",
              "datePosted": "5 days ago",
              "post": "Frontend Developer",
              "tag1": "Full Time",
              "tag2": "Junior Level",
              "pay": "$32/hour",
              "location": "Mumbai, India"
            },
            {
              "brandLogo": "https://cdn.simpleicons.org/microsoft",
              "company": "Microsoft",
              "datePosted": "2 days ago",
              "post": "Software Engineer",
              "tag1": "Full Time",
              "tag2": "Senior Level",
              "pay": "$55/hour",
              "location": "Hyderabad, India"
            },
            {
              "brandLogo": "https://cdn.simpleicons.org/amazon",
              "company": "Amazon",
              "datePosted": "1 week ago",
              "post": "Backend Developer",
              "tag1": "Full Time",
              "tag2": "Mid Level",
              "pay": "$42/hour",
              "location": "Bangalore, India"
            },
            {
              "brandLogo": "https://cdn.simpleicons.org/meta",
              "company": "Meta",
              "datePosted": "3 days ago",
              "post": "UI/UX Designer",
              "tag1": "Part Time",
              "tag2": "Mid Level",
              "pay": "$38/hour",
              "location": "Mumbai, India"
            },
            {
              "brandLogo": "https://cdn.simpleicons.org/apple",
              "company": "Apple",
              "datePosted": "10 weeks ago",
              "post": "iOS Developer",
              "tag1": "Full Time",
              "tag2": "Senior Level",
              "pay": "$60/hour",
              "location": "Hyderabad, India"
            },
            {
              "brandLogo": "https://cdn.simpleicons.org/netflix",
              "company": "Netflix",
              "datePosted": "4 days ago",
              "post": "Data Analyst",
              "tag1": "Full Time",
              "tag2": "Junior Level",
              "pay": "$35/hour",
              "location": "Remote, India"
            },
            {
              "brandLogo": "https://cdn.simpleicons.org/nvidia",
              "company": "NVIDIA",
              "datePosted": "2 weeks ago",
              "post": "Machine Learning Engineer",
              "tag1": "Full Time",
              "tag2": "Senior Level",
              "pay": "$65/hour",
              "location": "Pune, India"
            },
            {
              "brandLogo": "https://cdn.simpleicons.org/adobe",
              "company": "Adobe",
              "datePosted": "6 days ago",
              "post": "Product Designer",
              "tag1": "Full Time",
              "tag2": "Mid Level",
              "pay": "$40/hour",
              "location": "Noida, India"
            },
            {
              "brandLogo": "https://cdn.simpleicons.org/salesforce",
              "company": "Salesforce",
              "datePosted": "3 weeks ago",
              "post": "Cloud Engineer",
              "tag1": "Contract",
              "tag2": "Senior Level",
              "pay": "$58/hour",
              "location": "Bangalore, India"
            },
            {
              "brandLogo": "https://cdn.simpleicons.org/ibm",
              "company": "IBM",
              "datePosted": "10 days ago",
              "post": "Cybersecurity Analyst",
              "tag1": "Full Time",
              "tag2": "Junior Level",
              "pay": "$30/hour",
              "location": "Chennai, India"
            }
          ]

  return (
    <div className="parent">
      {arr.map(function(elem,idx){
        return <div key={idx}>
          <Card img = {elem.brandLogo} company = {elem.company} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}/> 
          </div>
      })}

    </div>
  )
}

export default App







