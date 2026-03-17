import './App.css'
import Cards from './components/Cards'
function App() {

  const arr = [
    {
      "logo" : "amazon-logo.jpg",
      "company" : "Amazon",
      "position" : "Web Developer",
      "tag1" : "full-time",
      "tag2" : "full-time",
      "pay" : "$129/hr"
    },
    {
      "logo" : "amazon-logo.jpg",
      "company" : "Google",
      "position" : "Sleeping",
      "tag1" : "part-time",
      "tag2" : "0-time",
      "pay" : "$154/hr"
    },
    {
      "logo" : "amazon-logo.jpg",
      "company" : "Oracle",
      "position" : "UI/UX Design",
      "tag1" : "full-time",
      "tag2" : "full-time",
      "pay" : "$76/hr"
    },
    {
      "logo" : "amazon-logo.jpg",
      "company" : "Infosys",
      "position" : "Khao-peeyo",
      "tag1" : "full-time",
      "tag2" : "full-time",
      "pay" : "$1 crore/hr"
    },
    {
      "logo" : "amazon-logo.jpg",
      "company" : "Apple",
      "position" : "App Developer",
      "tag1" : "full-time",
      "tag2" : "full-time",
      "pay" : "$675/hr"
    }
  ]

  return (
    <div className="parent">
      {arr.map(function(job){
     return (<Cards logo={job.logo} company={job.company} position={job.position} 
      tag1={job.tag1}  tag2={job.tag2} pay={job.pay} button/>
     )
     })}
    </div>
  )
}

export default App

// ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKg8FoxuVY21Gpmt2mJcZ0A0FeRO7luahz3JELpe1liu shreyaalpha1@gmail.com
