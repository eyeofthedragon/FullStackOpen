const Header = (props) => <h2>{props.name}</h2>

const Content = ({ parts }) => (
  <div>
    {parts.map(part => <Part part={part} key={part.id} />)}
  </div>
)

const Part = (props) => (
  <p>
    {props.part.name} {props.part.exercises}
  </p>
)

const Total = ({ parts }) => {
    const exercisesArray = parts.map(part => part.exercises)
    const total = exercisesArray.reduce(
        (accumulator, currentValue) => accumulator + currentValue
    )

    return (
        <div>
            <p>The total number of exercises in this course is {total}</p>
        </div>
    )
}

const Course = ({ course }) => {
    return (
        <div>
            <Header name={course.name} />
            <Content parts={course.parts} />
            <Total parts={course.parts} />
        </div>
    )
}

export default Course