"use client";
import useStudents from "@/hooks/useStudents";
import type StudentsInterface from "@/types/StudentsInterface";
import styles from "./Students.module.scss";

const Students = (): React.ReactElement => {
  const { students } = useStudents();

  return (
    <div className={styles.Students}>
      {students.map((student: StudentsInterface) => (
        <h2 key={student.id}>
          {`${student.Name} ${student.Surname} ${student.LastName}`}
        </h2>
      ))}
    </div>
  );
};

export default Students;
