import { useStudents } from '../context/StudentContext.jsx'

function StudentListPage() {
  const { students, addToFavourite, isFavourite } = useStudents()

  return (
    <section>
      <div className="page-heading">
        <h2>Student List</h2>
        <p>Add students to your favourites. Duplicates are blocked automatically.</p>
      </div>

      <ul className="card-list">
        {students.map((student) => {
          const added = isFavourite(student.id)

          return (
            <li key={student.id} className="card">
              <div>
                <h3>{student.name}</h3>
                <p>Roll number: {student.rollNumber}</p>
                <p className="muted">ID: {student.id}</p>
              </div>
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
    </section>
  )
}

export default StudentListPage
