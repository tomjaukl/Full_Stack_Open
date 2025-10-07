const App = () => {
  const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }
  return (
    <>
    <Header course={course.name} />
    <Content parts={course.parts} />
    <Total parts={course.parts} />
    </>
  )
}

const Header = (props) => {
  return (
    <div>
      <h1>{props.course}</h1>
    </div>
  )
}

const Content = (props) => {
  return (
    <div>
      <Part part={props.parts[0].name} exercises={props.parts[0].exercises} />
      <Part part={props.parts[1].name} exercises={props.parts[1].exercises} />
      <Part part={props.parts[2].name} exercises={props.parts[2].exercises} />
    </div>
  )
}

const Part = (props) => {
  return (
    <div>
      <h2>{props.part} has {props.exercises} exercises</h2>
    </div>
  )
}

const Total = (props) => {
  return (
    <div>
      <h3>Total number of exercises {props.parts[0].exercises + props.parts[1].exercises + props.parts[2].exercises}</h3>
    </div>
  )
}

const arto = {
  name: 'Arto Hellas',
  age: 35,
  education: 'PhD',

  greet: function() {
    console.log('hello, my name is ' + this.name)
  },
}

const clovek = {
  name: 'Tom',
  age: 10,
  greet: function() {
    console.log(`hello, my name is ${this.name} and I am ${this.age} years old`)
  },
}
arto.greet()  // "hello, my name is Arto Hellas" gets printed
clovek.greet()

export default App