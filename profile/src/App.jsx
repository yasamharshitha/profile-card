
import './App.css'

const App = () => {
       const name = "Harshitha";
       const Aim = "Aspire to be a skilled web developer";
       const description = "I am a passionate learner and enjoy working on web development projects.";
       const funFact = "I love to travel and explore new places."
       


  return (
    <>
      <div>
            <h1>Hello, I am {name} 🖐️ </h1>
            <p>{Aim}</p>
            <p>{description}</p>
            <p>Fun Fact: {funFact} 🎯</p>
      </div>
    </>
  );
}

export default App
