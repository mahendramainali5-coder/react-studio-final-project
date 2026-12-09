import ProfileCard from "../comp/ProfileCard";
import { COURSE_INFO, STUDENTS, VERIFIED_REACT_SKILLS } from "../data/students";

// Profile Page — Meet the Developers
// Reuses ProfileCard with props (evolved from week5-CP and react-props).

function ProfilePage() {
  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-violet">
            {COURSE_INFO.college} · {COURSE_INFO.major}
          </span>
          <h1>Meet the Developers</h1>
          <p>
            {COURSE_INFO.projectName} is a collaborative {COURSE_INFO.course}{" "}
            ({COURSE_INFO.year}) final project built by two Information
            Technology students. Both developer profiles are rendered using a
            single reusable <code>ProfileCard</code> component driven by{" "}
            <code>src/data/students.js</code>.
          </p>
        </div>
      </section>

      <div className="container">
        <section className="profile-grid" aria-label="Student Profiles">
          {STUDENTS.map((student) => (
            <ProfileCard
              key={student.id}
              name={student.name}
              studentId={student.id}
              initials={student.initials}
              role={student.role}
              bio={student.bio}
              accentColor={student.accentColor}
              secondaryColor={student.secondaryColor}
              college={student.college}
              major={student.major}
              course={student.course}
              photo={student.photo}
              photoPosition={student.photoPosition}
              hobbies={student.hobbies}
              learnedSkills={student.learnedSkills}
            />
          ))}
        </section>

        <section className="section" style={{ paddingTop: "12px" }}>
          <div className="section-header">
            <div>
              <span className="badge badge-cyan">Shared Curriculum Mastery</span>
              <h2>Verified React Concepts Covered in Class</h2>
              <p className="section-subtitle">
                Every concept below was taught and verified in our supplied
                weekly classroom projects and applied across REACT STUDIO.
              </p>
            </div>
          </div>

          <div className="tech-grid">
            {VERIFIED_REACT_SKILLS.map((skill) => (
              <article key={skill.title} className="tech-card">
                <h3>{skill.title}</h3>
                <span className="tech-source">{skill.source}</span>
                <p>{skill.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default ProfilePage;
