import { createContext, useContext, useMemo, useState } from 'react'

const StudentContext = createContext(null)

const INITIAL_STUDENTS = [
  { id: 'STU001', name: 'Aisha Rahman', rollNumber: '101' },
  { id: 'STU002', name: 'Ben Carter', rollNumber: '102' },
  { id: 'STU003', name: 'Chloe Nguyen', rollNumber: '103' },
  { id: 'STU004', name: 'Diego Alvarez', rollNumber: '104' },
  { id: 'STU005', name: 'Elena Petrova', rollNumber: '105' },
  { id: 'STU006', name: 'Farhan Malik', rollNumber: '106' },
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
