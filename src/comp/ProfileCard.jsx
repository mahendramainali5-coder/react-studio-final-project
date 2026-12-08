// Reusable ProfileCard component using destructured props
// Evolved from week5-CP/src/comp/StudentIntro.jsx and react-props/src/comp/StudentDest.jsx

function ProfileCard({
  name,
  studentId,
  initials,
  accentColor,
  secondaryColor,
  college,
  major,
  course,
  photo,
  photoStatus,
  hobbies,
  hobbiesConfirmed,
  learnedSkills,
}) {
  const avatarStyle = {
    background: `linear-gradient(135deg, ${accentColor}, ${secondaryColor})`,
  };

  return (
    <article className="profile-card">
      <div className="profile-card-top">
        <div className="profile-avatar" style={avatarStyle}>
          {photo ? (
            <img src={photo} alt={`${name} portrait`} />
          ) : (
            <span aria-label={`${name} initials avatar`}>{initials}</span>
          )}
        </div>

        <div>
          <h2>{name}</h2>
          <p className="profile-id-pill">Student ID: {studentId}</p>
          <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "4px" }}>
            {photoStatus}
          </p>
        </div>
      </div>

      <div className="profile-meta-grid">
        <div>
          <span className="profile-meta-label">College</span>
          <span className="profile-meta-value">{college}</span>
        </div>
        <div>
          <span className="profile-meta-label">Major</span>
          <span className="profile-meta-value">{major}</span>
        </div>
        <div style={{ gridColumn: "1 / -1" }}>
          <span className="profile-meta-label">Course</span>
          <span className="profile-meta-value">{course}</span>
        </div>
      </div>

      <div>
        <h3 className="profile-section-title">Hobbies &amp; Personal Interests</h3>
        {hobbiesConfirmed ? (
          <div className="profile-skills-wrap">
            {hobbies.map((hobby) => (
              <span key={hobby} className="badge">
                {hobby}
              </span>
            ))}
          </div>
        ) : (
          <div className="profile-pending-note">
            <strong>Confirmation Needed:</strong>{" "}
            {hobbies[0]} Edit <code>src/data/students.js</code> to add verified
            personal hobbies or a profile photograph before academic submission.
          </div>
        )}
      </div>

      <div>
        <h3 className="profile-section-title">Learned React Skills (Verified in Class)</h3>
        <div className="profile-skills-wrap">
          {learnedSkills.map((skill) => (
            <span key={skill} className="badge badge-cyan">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProfileCard;
