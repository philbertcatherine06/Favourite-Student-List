import { useStudents } from '../context/StudentContext.jsx'

function FavouriteStudentsPage() {
  const { favourites, removeFromFavourite } = useStudents()

  return (
    <section>
      <div className="page-heading">
        <h2>Favourite Students</h2>
        <p>This list is shared across pages through Student Context.</p>
      </div>

      {favourites.length === 0 ? (
        <p className="empty-state">No favourite students added yet</p>
      ) : (
        <ul className="card-list">
          {favourites.map((student) => (
            <li key={student.id} className="card">
              <div>
                <h3>{student.name}</h3>
                <p>Roll number: {student.rollNumber}</p>
                <p className="muted">ID: {student.id}</p>
              </div>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => removeFromFavourite(student.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default FavouriteStudentsPage
