
import { useState } from 'react'
import './App.css'

function App() {
  const [languages, setlanguages] = useState(['HTML', 'CSS', 'JavaScript', 'React', 'NodeJS', 'ExpressJS', 'MongoDB'])
  const [student,setstudent] = useState({
    name:'Surya',
    age: 20,
    course: 'ECE',
    university: 'RCE',
    cgpa: 8.5,
  })
  const [cards,setcards] = useState([{
    banner:'https://cdn.hashnode.com/res/hashnode/image/upload/v1739013258340/0b029386-744a-4f57-bfde-1091c94d11ae.png',
    title:'JavaScript',
    description:'JavaScript is a high-level, interpreted programming language that serves as one of the three core technologies of the World Wide Web, alongside HTML and CSS. While HTML provides the structure and CSS handles the styling, JavaScript provides the behavior, turning static pages into interactive and dynamic experiences',
  },
  {
    banner:'https://d585tldpucybw.cloudfront.net/sfimages/default-source/blogs/templates/social/reactt-light_1200x628.png?sfvrsn=43eb5f2a_2',
    title:'React',
    description:'AI Overview React.js (also known as ReactJS or simply React) is a free and open-source JavaScript library used for building user interfaces (UIs), specifically for single-page applications (SPAs). Originally developed by Meta (formerly Facebook) in 2013, it is now maintained by Meta and a vast open-source community.',
  },
  {
    banner:'https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg',
    title:'NodeJS',
    description:'Node.js is a free, open-source, cross-platform JavaScript runtime environment that allows developers to run JavaScript code outside of a web browser. Built on Google Chrome V8 JavaScript engine, it enables the use of JavaScript for server-side scripting, creating dynamic web page content before it is sent to a users browser.', 
  },
  {
    banner:'https://www.developer-tech.com/wp-content/uploads/2021/02/mongodb-atlas-google-cloud-partnership-nosql-databases-integrations-2.jpg',
    title:'MongoDB',
    description:'MongoDB is a popular, open-source NoSQL document-oriented database designed for high performance, scalability, and flexibility. Unlike traditional relational databases (RDBMS) that use tables and rows, MongoDB stores data in flexible, JSON-like BSON documents, allowing for dynamic schemas where data structures can evolve over time.', 
  }
  ])
  return (
    <>
    <div className="container1">
      <h1>Programming languages</h1>
      <div className="box">
        {
          languages.map((val)=>{
            return (
              <p>{val}</p>
            )
          })
        }
      </div>
    </div>
    <div className="container2">
      <h2>Student Details</h2>
      <div className="box1">
        <label>Name</label>
        <value>{student.name}</value>
      </div>
      <div className="box1">
        <label>Age</label>
        <value>{student.age}</value>
      </div>
      <div className="box1">
        <label>Course</label>
        <value>{student.course}</value>
      </div>
      <div className="box1">
        <label>University</label>
        <value>{student.university}</value>
      </div>
      <div className="box1">
        <label>CGPA</label>
        <value>{student.cgpa}</value>
      </div>
    </div>
    <div className="container3">
      {cards.map((card) => {
        return (
          <div className="card">
            <img src={card.banner} alt={card.title} />
            <h2>{card.title}</h2>
            <p>{card.description}</p>
          </div>
        )
      })}
    </div>
    </>
  )
}

export default App
