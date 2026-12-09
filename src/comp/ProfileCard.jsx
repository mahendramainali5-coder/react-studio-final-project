// Reusable ProfileCard component using destructured props
// Evolved from week5-CP/src/comp/StudentIntro.jsx and react-props/src/comp/StudentDest.jsx

function ProfileCard({
  name,
  studentId,
  initials,
  role,
  bio,
  accentColor,
  secondaryColor,
  college,
  major,
  course,
  photo,
  photoPosition,
  hobbies,
  learnedSkills,
}) {
  const avatarStyle = {
    background: `linear-gradient(135deg, ${accentColor}, ${secondaryColor})`,
    borderColor: accentColor,
  };

  return (
    <article className="profile-card">
      <div className="profile-card-top">
        <div className="profile-avatar" style={avatarStyle}>
          {photo ? (
            <img
              src={photo}
              alt={`${name} portrait`}
              style={{ objectPosition: photoPosition || "center 20%" }}
            />
          ) : (
            <span aria-label={`${name} initials avatar`}>{initials}</span>
          )}
        </div>

        <div>
          <h2>{name}</h2>
          <p className="profile-id-pill">Student ID: {studentId}</p>
          {role && (
            <p className="profile-role-line">{role}</p>
          )}
        </div>
      </div>

      {bio && <p className="profile-bio">{bio}</p>}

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
        <h3 className="profile-section-title">Interests &amp; Focus Areas</h3>
        <div className="profile-skills-wrap">
          {hobbies.map((hobby) => (
            <span key={hobby} className="badge badge-violet">
              {hobby}
            </span>
          ))}
        </div>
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
