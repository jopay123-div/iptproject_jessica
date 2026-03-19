import React from 'react';
import './Portfolio.css'; 
const Portfolio = () => {
  return (
    <>
      <header>
        {/* Navigation Bar */}
        <nav style={{ padding: '10px 0', borderBottom: '1px solid #ccc' }}>
          <ul style={{ listStyle: 'none', display: 'flex', gap: '20px', padding: 0 }}>
            <li><a href="#about-me">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#reflection">Reflection</a></li>
          </ul>
        </nav>

        <img src="./image.png" alt="Jessica Cortuna" width="150" style={{ marginTop: '20px' }} />
        <h1>Jessica Cortuna</h1>
        <p>Aspiring IT Graduate | Software Developer</p>
      </header>

      <hr />

      <section id="about-me">
        <h2>About Me</h2>
        <p>
          I am a dedicated IT graduate focused on building functional and user-centric digital solutions. 
          I enjoy solving complex problems through clean code and am eager to contribute to the tech industry.
        </p>
        
        <h3>Interests & Goals</h3>
        <p>
          My primary area of interest is <strong>Web Development and Backend Systems</strong>. 
          I aim to master modern frameworks to build scalable applications. My goal is to bridge 
          the gap between complex logic and seamless user experiences.
        </p>

        <h3>Biggest Accomplishment</h3>
        <p>
          Successfully developing and deploying a functional web-based inventory system for my 
          Baby thesis project, which improved data accuracy and streamlined manual processes.
        </p>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <h3>Programming Languages</h3>
        <ul>
          <li>HTML5 & CSS3</li>
          <li>JavaScript</li>
          <li>PHP</li>
          <li>SQL</li>
        </ul>

        <h3>Tools & Frameworks</h3>
        <ul>
          <li>React.js</li>
          <li>Vite</li>
          <li>Bootstrap</li>
          <li>Git & GitHub</li>
        </ul>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        
        <article>
          <h3>E-Learning Management System</h3>
          <p>An academic project designed to help students access resources and quizzes online.</p>
          <p><strong>Role:</strong> Lead Programmer</p>
          <p><strong>Technologies Used:</strong> PHP, MySQL, JavaScript</p>
        </article>

        <article>
          <h3>Personal Portfolio Site</h3>
          <p>A responsive single-page application to showcase my technical journey and projects.</p>
          <p><strong>Role:</strong> Frontend Developer</p>
          <p><strong>Technologies Used:</strong> React.js, Vite, CSS</p>
        </article>
      </section>

      <section id="reflection">
        <h2>Reflection</h2>
        
        <div>
          <h3>What are the concepts you’ve learned in Full-stack development and React.js?</h3>
          <p>
            I have learned the importance of Component-Based Architecture and state management using 
            hooks like <code>useState</code>. In full-stack development, I’ve understood how to 
            connect a frontend interface to a database and handle data securely using CRUD operations.
          </p>
        </div>

        <div>
          <h3>What are the concepts that you still want to learn further?</h3>
          <p>
            I am interested in learning more about advanced State Management (like Redux) and 
            exploring Cloud Services (like Firebase or AWS) to deploy more robust applications.
          </p>
        </div>
      </section>

      <hr />

      <footer>
        <p>&copy; 2026 Jessica Cortuna. All rights reserved.</p>
      </footer>
    </>
  );
};

export default Portfolio;