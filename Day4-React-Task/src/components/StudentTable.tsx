
interface Student {
  id: number;
  name: string;
  email: string;
}

interface StudentTableProps {
  students: Student[];
}

function StudentTable({ students }: StudentTableProps) {
  return (
    <table
      style={{
        width: '100%',
        borderCollapse: 'collapse',
        marginTop: '20px',
      }}
    >
      <caption style={{ marginBottom: '10px', fontWeight: 'bold' }}>
        Student Records
      </caption>

      <thead>
        <tr style={{ backgroundColor: '#dbeafe' }}>
          <th scope="col" style={{ padding: '12px', border: '1px solid #ccc' }}>
            ID
          </th>
          <th scope="col" style={{ padding: '12px', border: '1px solid #ccc' }}>
            Name
          </th>
          <th scope="col" style={{ padding: '12px', border: '1px solid #ccc' }}>
            Email
          </th>
        </tr>
      </thead>

      <tbody>
        {students.length > 0 ? (
          students.map((student) => (
            <tr key={student.id}>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                {student.id}
              </td>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                {student.name}
              </td>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                {student.email}
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={3} style={{ padding: '12px', textAlign: 'center' }}>
              No students found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default StudentTable;
