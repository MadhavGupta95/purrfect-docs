export const templates = [
  {
    id: "blank",
    label: "Blank Document",
    imageUrl: "/blank-document.svg",
    initialContent: `
      <h1></h1>
      <p></p>
    `,
  },
  {
    id: "software-proposal",
    label: "Software Proposal",
    imageUrl: "/software-proposal.svg",
    initialContent: `
      <h1>Software Proposal</h1>
      <h2>Project Overview</h2>
      <p>Provide a brief description of the software project, its purpose, and primary goals.</p>

      <h2>Scope of Work</h2>
      <ul>
        <li>Feature or requirement 1</li>
        <li>Feature or requirement 2</li>
        <li>Feature or requirement 3</li>
      </ul>

      <h2>Deliverables</h2>
      <ul>
        <li>Deliverable 1</li>
        <li>Deliverable 2</li>
        <li>Deliverable 3</li>
      </ul>

      <h2>Timeline</h2>
      <p>Describe estimated phases and duration of the project.</p>

      <h2>Budget</h2>
      <p>Provide estimated cost breakdown and payment structure.</p>
    `,
  },
  {
    id: "project-proposal",
    label: "Project Proposal",
    imageUrl: "/project-proposal.svg",
    initialContent: `
      <h1>Project Proposal</h1>

      <h2>Introduction</h2>
      <p>Introduce the project and its objectives.</p>

      <h2>Objectives</h2>
      <ul>
        <li>Main objective 1</li>
        <li>Main objective 2</li>
        <li>Main objective 3</li>
      </ul>

      <h2>Project Plan</h2>
      <p>Outline the phases and steps required for successful execution.</p>

      <h2>Expected Outcomes</h2>
      <p>Detail the measurable outcomes or impact of this project.</p>
    `,
  },
  {
    id: "business-letter",
    label: "Business Letter",
    imageUrl: "/business-letter.svg",
    initialContent: `
      <p>Your Name<br/>
      Your Position<br/>
      Company Name<br/>
      Company Address</p>

      <p>Date: ____________________</p>

      <p>Recipient Name<br/>
      Recipient Position<br/>
      Recipient Company<br/>
      Recipient Address</p>

      <h2>Subject: [Insert Subject Here]</h2>

      <p>Dear [Recipient Name],</p>

      <p>Write the body of your business letter here. Keep it clear,
      concise, and professional.</p>

      <p>Sincerely,<br/>
      Your Name</p>
    `,
  },
  {
    id: "resume",
    label: "Resume",
    imageUrl: "/resume.svg",
    initialContent: `
      <h1>Your Name</h1>
      <p>Email • Phone • Location</p>

      <h2>Professional Summary</h2>
      <p>A short summary describing your experience and strengths.</p>

      <h2>Experience</h2>
      <h3>Job Title — Company Name</h3>
      <p>Month YYYY – Present</p>
      <ul>
        <li>Responsibility or achievement 1</li>
        <li>Responsibility or achievement 2</li>
      </ul>

      <h2>Education</h2>
      <h3>Degree — Institution Name</h3>
      <p>Year of completion</p>

      <h2>Skills</h2>
      <ul>
        <li>Skill 1</li>
        <li>Skill 2</li>
        <li>Skill 3</li>
      </ul>
    `,
  },
  {
    id: "cover-letter",
    label: "Cover Letter",
    imageUrl: "/cover-letter.svg",
    initialContent: `
      <p>Your Name<br/>
      Your Email • Phone</p>

      <p>Date: ____________________</p>

      <p>Hiring Manager<br/>
      Company Name</p>

      <p>Dear Hiring Manager,</p>

      <p>Introduce yourself and explain why you're applying for the role. 
      Highlight your experience and why you're a strong fit.</p>

      <p>Thank you for considering my application.</p>

      <p>Sincerely,<br/>
      Your Name</p>
    `,
  },
  {
    id: "letter",
    label: "Letter",
    imageUrl: "/letter.svg",
    initialContent: `
      <p>Your Name<br/>
      Your Address</p>

      <p>Date: ____________________</p>

      <p>Recipient Name<br/>
      Recipient Address</p>

      <p>Dear [Recipient],</p>

      <p>Write the body of your letter here.</p>

      <p>Sincerely,<br/>
      Your Name</p>
    `,
  },
];
