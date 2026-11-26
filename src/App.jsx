
import {
  Trophy,
  BookOpen,
  Hand,
  Pencil,
  GitBranch,
  Code,
  Cpu,
  Accessibility
} from "lucide-react";

function AptitudeHero(props) {
  return (
    <section className="hero-section">

      {/* Decorative icons */}
      <Trophy className="floating-icon trophy" />
      <BookOpen className="floating-icon book" />
      <Hand className="floating-icon hand" />
      <Pencil className="floating-icon pencil" />
      <GitBranch className="floating-icon branch" />
      <Code className="floating-icon code" />
      <Cpu className="floating-icon cpu" />
      <Accessibility className="floating-icon accessibility" />

      {/* Main content */}
      <div className="hero-content">

        <h1 className="hero-title">
          {props.title}
        </h1>

        <h2 className="hero-tagline">
          {props.tagline}
        </h2>

        <p className="hero-description">
          {props.description}
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            {props.primaryButton}
          </button>

          <button className="secondary-btn">
            {props.secondaryButton}
          </button>
        </div>

      </div>
    </section>
  );
}

function LearnersSection(props) {
  return (
    <section className="learners-section">

      <div className="learners-banner">
        <h2>{props.title}</h2>
        <p>{props.description}</p>
      </div>

      <div className="courses-content">
        <h1>{props.courseTitle}</h1>
        <p>{props.courseDescription}</p>
      </div>

    </section>
  );
}

function App() {
  return (
    <main>

      <AptitudeHero
        title="Aptitude Guru Hem"
        tagline={
          <>
            At AGH, we shape futures and build skills that
            <br />
            <em>ignite your career journey.</em>
          </>
        }
        description="Where Success Meets Opportunity! Are you ready to embark on a transformative journey towards success? At Aptitude Guru Hem, we are committed to providing you with the essential skills and knowledge to excel in your professional endeavors. Our expert training in aptitude and coding equips you to conquer every challenge, from company interview assessments to prestigious coding platforms like LeetCode, GeeksForGeeks, HackerRank, and more."
        primaryButton="Start Your Learning"
        secondaryButton="Join a Live Demo"
      />

      <LearnersSection
        title="Learners Today, Leaders Tomorrow"
        description="With our continuous research and development, we provide you with an excellent Aptitude training."
        courseTitle="Our Courses"
        courseDescription="Explore a wide range of curated courses for every learner. Structured to enhance knowledge, skills, and career growth."
      />

    </main>
  );
}

export default App;
