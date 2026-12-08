import MarginaliaPortfolioTemplate from "@/components/ui/marginalia-portfolio-template"

// Content ported from the old static site (commit 178add2). Everything the
// old template expressed — greeting, summary, education, skills, languages,
// awards, projects, contact — lives here now, as props. Replace the
// placeholder wording with real details as you have them.
const IMG = "/site/portfolio"

export default function App() {
  return (
    <MarginaliaPortfolioTemplate
      name="Ashley"
      role="Your Job Title at Your Company"
      year="2026"
      location="Your City, Your Country"
      title="Portfolio"
      docLabel="Curriculum Vitae"
      portrait="/site/turtleshrunk.png"
      traits={["curious", "pragmatic", "precise", "calm", "playful", "kind"]}
      greeting="Hi, I'm Ashley!"
      bio="I love building things that people find genuinely useful. *Your strengths, and the kind of work you do,* go here — plus [what you are looking for next]. Outside work: your hobbies, and the languages you speak."
      educationIntro="Two institutions, one thread."
      education={[
        { title: "BSc in Your Subject", place: "Your University", period: "2022 – 2025", circled: true },
        { title: "A Levels / High School Diploma", place: "Your School", period: "2015 – 2022" },
      ]}
      cvUrl="https://ashley-kassanda.github.io/site/cv_latest.pdf"
      cvNote="the long version"
      languages={[
        { name: "English", level: "native", value: 1 },
        { name: "French", level: "advanced", value: 0.75 },
        { name: "Italian", level: "intermediate", value: 0.5 },
        { name: "Spanish", level: "intermediate", value: 0.5 },
        { name: "German", level: "beginner", value: 0.25 },
      ]}
      tools={[
        { name: "Python", mark: "Py", bg: "#3776ab", fg: "#ffffff", note: "libraries and what you have used them for" },
        { name: "TypeScript", mark: "Ts", bg: "#3178c6", fg: "#ffffff", note: "frameworks and what you have built" },
        { name: "SQL", mark: "Sql", bg: "#336791", fg: "#ffffff", note: "databases you have worked with" },
        { name: "AWS", mark: "AWS", bg: "#ff9900", fg: "#232f3e", note: "cloud services you have used" },
        { name: "PostgreSQL", mark: "Pg", bg: "#699eca", fg: "#ffffff", note: "pipelines, warehouses and analytics" },
        { name: "Docker", mark: "Dk", bg: "#2496ed", fg: "#ffffff", note: "version control, testing, CI/CD" },
      ]}
      toolNote="hover a tool"
      projectsNote="the builds behind the bullets"
      projects={[
        {
          name: "Project One",
          tagline: "A Web Application.",
          kind: "Web · Application",
          year: "2026",
          summary: "A short description of what you built and who it was for. Two or three sentences work best: the problem, your approach, and [the result]. Add a second paragraph for future plans or *lessons learnt*.",
          challenge: "What was the problem, and how did you approach it?",
          images: [`${IMG}/art-1.jpg`, `${IMG}/shot-1.jpg`, `${IMG}/hero-swirl.jpg`],
          screens: ["stats", "cover", "detail"],
          accent: "#1f6f6b",
          tag: "web app",
        },
        {
          name: "Project Two",
          tagline: "A Research Piece.",
          kind: "Research · Collaboration",
          year: "2025",
          summary: "Project Two was a collaboration. Say who you worked with, what question you asked, and *what you found*. A quote from a lecturer or collaborator goes here.",
          note: "the write-up lives in the portfolio",
          images: [`${IMG}/art-2.jpg`, `${IMG}/shot-2.jpg`, `${IMG}/art-3.jpg`],
          screens: ["feed", "cover", "detail"],
          accent: "#e0613a",
          tag: "research",
        },
        {
          name: "Project Three",
          tagline: "A Data Analysis.",
          kind: "Data · Investigation",
          year: "2025",
          summary: "A data investigation with a named partner or dataset. State the headline number, such as [90% accuracy] or *2× faster*, and what it made possible.",
          challenge: "Which dataset, and which question?",
          stats: [
            { value: 90, suffix: "%", label: "accuracy" },
            { value: 2, suffix: "×", label: "faster" },
          ],
          images: [`${IMG}/shot-3.jpg`, `${IMG}/hero-swirl.jpg`, `${IMG}/art-1.jpg`],
          screens: ["stats", "detail", "feed"],
          accent: "#8a5a2b",
          tag: "data",
        },
        {
          name: "Project Four",
          tagline: "Big Data Pipeline.",
          kind: "Data · Infrastructure",
          year: "2024",
          summary: "A short description of a fourth project. Each project is an independent block — remove any you do not need. Add *a one-line achievement* here.",
          images: [`${IMG}/art-3.jpg`, `${IMG}/shot-2.jpg`, `${IMG}/art-2.jpg`],
          screens: ["cover", "feed", "detail"],
          accent: "#1f2a2b",
          tag: "pipeline",
        },
      ]}
      factsNote="awards & off the clock"
      facts={[
        { doodle: "pencil", text: "Hackathons: Hackathon Name — one-line result" },
        { doodle: "book", text: "Dean's List / Scholarship — with the year" },
        { doodle: "globe", text: "Certification Name — issuer, level and year" },
        { doodle: "coffee", text: "Interests: your hobbies, one per bullet" },
      ]}
      thanks="The End."
      email="hello@example.com"
      links={[
        { label: "Portfolio", href: "https://ashley-kassanda.github.io/site/" },
        { label: "LinkedIn", href: "https://www.linkedin.com" },
        { label: "GitHub", href: "https://github.com" },
      ]}
      letter={"Alas, this was just a supercut!\n\nTo discover more projects that didn't make this PDF, follow the link — my GitHub can be found there.\n\nThe End. La fin."}
      colors={{ paper: "#fafffa", night: "#052e16", ink: "#14532d", pen: "#e0613a" }}
    />
  )
}
