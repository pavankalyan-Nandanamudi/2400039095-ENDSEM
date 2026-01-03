import React from "react";

export default function StudentPage() {
  // JSON object with student details
  const student = {
    name: "Rahul Sharma",
    rollNumber: "CS2025-014",
    department: "Computer Science",
    profileImage:
      "https://via.placeholder.com/150" // sample profile image
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Profile Image */}
        <img
          src={student.profileImage}
          alt="Student Profile"
          style={styles.image}
        />

        {/* Student Details */}
        <h2 style={styles.name}>{student.name}</h2>

        <div style={styles.details}>
          <p>
            <strong>Roll Number:</strong> {student.rollNumber}
          </p>
          <p>
            <strong>Department:</strong> {student.department}
          </p>
        </div>
      </div>
    </div>
  );
}

// Basic UI styles
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f8"
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "24px",
    borderRadius: "12px",
    width: "300px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)"
  },
  image: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "16px"
  },
  name: {
    margin: "8px 0",
    color: "#333"
  },
  details: {
    marginTop: "12px",
    color: "#555",
    fontSize: "14px",
    lineHeight: "1.6"
  }
};
