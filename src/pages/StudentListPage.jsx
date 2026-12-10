import { useStudents } from '../context/StudentContext.jsx'

function StudentListPage() {
  const { students, addToFavourite, isFavourite } = useStudents()

  return (
    <>
      <h2>Student List</h2>
      <p>Add students to your favourites. Duplicates are blocked automatically.</p>

      <ul className="card-list">
        {students.map((student) => {
          const added = isFavourite(student.id)

          return (
            <li key={student.id} className="card">
              <>
                <h3>{student.name}</h3>
                <p>Roll number: {student.rollNumber}</p>
                <p className="muted">ID: {student.id}</p>
              </>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => addToFavourite(student)}
                disabled={added}
              >
                {added ? 'Added to Favourite' : 'Add to Favourite'}
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export default StudentListPage
