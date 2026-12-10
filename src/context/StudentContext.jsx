import { createContext, useContext, useMemo, useState } from 'react'

const StudentContext = createContext(null)

const INITIAL_STUDENTS = [
  { id: 'STU001', name: 'Philbert', rollNumber: '101' },
  { id: 'STU002', name: 'Catherine Victoria', rollNumber: '102' },
  { id: 'STU003', name: 'Jean Claude', rollNumber: '103' },
  { id: 'STU004', name: 'Phillipe Louise', rollNumber: '104' },
  { id: 'STU005', name: 'Floraence', rollNumber: '105' },
  { id: 'STU006', name: 'John Francis', rollNumber: '106' },
]

export function StudentProvider({ children }) {
  const [students] = useState(INITIAL_STUDENTS)
  const [favourites, setFavourites] = useState([])

  const addToFavourite = (student) => {
    setFavourites((current) => {
      const alreadyAdded = current.some((item) => item.id === student.id)
      if (alreadyAdded) {
        return current
      }
      return [...current, student]
    })
  }

  const removeFromFavourite = (studentId) => {
    setFavourites((current) => current.filter((item) => item.id !== studentId))
  }

  const isFavourite = (studentId) =>
    favourites.some((item) => item.id === studentId)

  const value = useMemo(
    () => ({
      students,
      favourites,
      addToFavourite,
      removeFromFavourite,
      isFavourite,
    }),
    [students, favourites],
  )

  return (
    <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
  )
}

export function useStudents() {
  const context = useContext(StudentContext)
  if (!context) {
    throw new Error('useStudents must be used inside StudentProvider')
  }
  return context
}
