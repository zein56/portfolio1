import { personalInfo, projects, skills, dashboardStats, recentActivities } from "../data/mockData";
import "../styles/window-content.css";

export function AboutContent() {
  return (
    <div className="content-about-classic">
      <div className="about-header-classic">
        <img src="https://media.licdn.com/dms/image/v2/D5603AQFFvZDjcSBY4A/profile-displayphoto-scale_100_100/B56Zn2RargI8Ac-/0/1760773385704?e=1769040000&v=beta&t=tk47KRSECuOUrsFRTw9YgPjpbcAatgNgC-IsHB5miXk" alt="Profile" className="border-sunken" />
        <div className="header-text-classic">
          <h1>{personalInfo.name}</h1>
          <p>{personalInfo.title}</p>
        </div>
      </div>

      <div className="classic-section">
        <h3>Biography</h3>
        <div className="classic-field border-sunken">
          <p>{personalInfo.bio}</p>
        </div>
      </div>

      <div className="classic-section">
        <h3>Contact Information</h3>
        <ul className="classic-list">
          <li><b>Email:</b> <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></li>
          <li><b>LinkedIn:</b> <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">Profile</a></li>
          <li><b>GitHub:</b> <a href={personalInfo.github} target="_blank" rel="noreferrer">Repositories</a></li>
        </ul>
      </div>
    </div>
  );
}

export function ProjectsContent() {
  return (
    <div className="content-projects-classic">
      <div className="classic-toolbar border-raised">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Help</span>
      </div>
      <div className="projects-classic-grid">
        {projects.map(project => (
          <div key={project.id} className="project-classic-item" onDoubleClick={() => project.liveUrl && window.open(project.liveUrl, '_blank')}>
            <img src="https://win98icons.alexmeub.com/icons/png/application_executable-0.png" alt="" />
            <span>{project.title}.exe</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsContent() {
  return (
    <div className="content-skills-classic">
      <h3>Technical Skills</h3>
      <div className="skills-classic-list border-sunken">
        {skills.map(skill => (
          <div key={skill.name} className="skill-classic-item">
            <span className="skill-name">{skill.name}</span>
            <div className="skill-meter-container border-sunken">
              <div className="skill-meter-fill" style={{ width: `${skill.level}%` }} />
            </div>
            <span className="skill-percent">{skill.level}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContactContent() {
  return (
    <div className="content-contact-classic">
      <h3>Send Message</h3>
      <div className="contact-form-classic">
        <div className="form-row">
          <label>To:</label>
          <input type="text" value={personalInfo.email} readOnly className="border-sunken" />
        </div>
        <div className="form-row">
          <label>Subject:</label>
          <input type="text" defaultValue="Inquiry from Portfolio" className="border-sunken" />
        </div>
        <textarea className="border-sunken" rows="8"></textarea>
        <div className="form-actions">
          <button className="btn-win95">Send</button>
          <button className="btn-win95">Cancel</button>
        </div>
      </div>
    </div>
  );
}

export function MyComputerContent() {
  const items = [
    { id: 'drive-c', title: '(C:)', icon: "https://win98icons.alexmeub.com/icons/png/hard_disk_drive-0.png" },
    { id: 'control-panel', title: 'Control Panel', icon: "https://win98icons.alexmeub.com/icons/png/settings_gear-0.png" },
    { id: 'printers', title: 'Printers', icon: "https://win98icons.alexmeub.com/icons/png/printer-0.png" },
    { id: 'dial-up', title: 'Dial-Up Networking', icon: "https://win98icons.alexmeub.com/icons/png/network_connection_control_panel-0.png" },
  ];

  return (
    <div className="folder-grid">
      {items.map(item => (
        <div key={item.id} className="folder-item">
          <img src={item.icon} alt="" />
          <span>{item.title}</span>
        </div>
      ))}
    </div>
  );
}

export function TrashContent() {
  return (
    <div className="empty-state">
      <img src="https://win98icons.alexmeub.com/icons/png/recycle_bin_empty-0.png" alt="" />
      <p>The Recycle Bin is empty.</p>
    </div>
  );
}

export function DashboardContent() {
  return (
    <div className="content-dashboard-classic">
      <h3>System Information</h3>
      <div className="stats-classic-grid">
        <div className="stat-row">
          <span>Total Projects:</span>
          <span>{dashboardStats.totalProjects}</span>
        </div>
        <div className="stat-row">
          <span>Total Skills:</span>
          <span>{dashboardStats.totalSkills}</span>
        </div>
        <div className="stat-row">
          <span>Experience:</span>
          <span>{dashboardStats.yearsExperience} Years</span>
        </div>
      </div>
      <div className="recent-log-classic">
        <h3>Recent Log</h3>
        <div className="log-area-classic border-sunken">
          {recentActivities.map(act => (
            <div key={act.id} className="log-line">
              {act.icon} {act.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}