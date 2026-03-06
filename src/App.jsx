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
    }
  ]

  return (
    <div className="parent">
      {arr.map(function(job){
     <Cards logo={job.logo} company={job.company} position={job.position} tag1={job.tag1}  tag2={job.tag2} pay={job.pay} button/>

     })}
    </div>
  )
}

export default App
