
import { notFound } from "next/navigation";
import Link from "next/link";

type Student = {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: {
    city: string;
    street: string;
    zipcode: string;
  };
  company: {
    name: string;
  };
};

export const instant = false;

export default async function StudentDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`,
    { next: { revalidate: 60 } }
  );

  if (!response.ok) {
    notFound();
  }

  const student: Student = await response.json();

  if (!student.id) {
    notFound();
  }

  return (
    <main className="details-page">
      <Link href="/" className="back-button">
        ← Back to Student List
      </Link>

      <div className="details-header">
        <div className="details-avatar">
          {student.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <p className="details-label">STUDENT PROFILE</p>
          <h1>{student.name}</h1>
          <p className="details-id">Student ID: {student.id}</p>
        </div>
      </div>

      <section className="details-card">
        <h2>Personal Information</h2>

        <div className="details-grid">
          <div className="detail-item">
            <span>Email Address</span>
            <p>{student.email}</p>
          </div>

          <div className="detail-item">
            <span>Phone Number</span>
            <p>{student.phone}</p>
          </div>

          <div className="detail-item">
            <span>City</span>
            <p>{student.address.city}</p>
          </div>

          <div className="detail-item">
            <span>Street Address</span>
            <p>{student.address.street}</p>
          </div>

          <div className="detail-item">
            <span>Zip Code</span>
            <p>{student.address.zipcode}</p>
          </div>

          <div className="detail-item">
            <span>Company</span>
            <p>{student.company.name}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
