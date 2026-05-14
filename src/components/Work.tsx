import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "../lib/gsap-react";




const projectData = [
  {
    name: "Boon India",
    url: "https://www.boonindia.ai/",
    category: "Cloud Architecture & DevOps",
    tools: "AWS, Terraform, Docker, CI/CD, Nginx",
    image: "/images/boon_india_real.jpg",
    description: "Architected and maintained highly available AWS infrastructure for Boon India, automating provisioning with Terraform and streamlining CI/CD pipelines.",
  },
  {
    name: "Boon Gulf",
    url: "https://boongulf.ai/",
    category: "Regional Infrastructure & SRE",
    tools: "AWS, Kubernetes, Helm, Prometheus, Grafana",
    image: "/images/boon_gulf_real.jpg",
    description: "Deployed scalable microservices and robust monitoring solutions for Boon Gulf, ensuring zero-downtime deployments and regional reliability.",
  },
  {
    name: "SKY (UK)",
    url: "https://www.sky.com/",
    category: "Telecom Cloud SRE",
    tools: "AWS, Kubernetes, Ansible, CloudWatch, Python",
    image: "/images/sky_telecom_real.jpg",
    description: "Managed critical UK telecom services including broadband and voice, establishing high-traffic observability and driving 99.99% system uptime.",
  },
  {
    name: "T-Systems",
    url: "https://www.telekom.com/en",
    category: "Telecom Infrastructure & Automation",
    tools: "Jenkins, Docker, Linux, Bash, Git",
    image: "/images/t_systems_real.jpg",
    description: "Engineered automated telecom billing pipelines and robust CI/CD frameworks for Dutch telecom microservices during my tenure via Tata Elxsi.",
  },
  {
    name: "OSN",
    url: "https://www.osn.com/en-sa/home",
    category: "Media Streaming DevOps",
    tools: "AWS, Terraform, Datadog, CDN, Scripting",
    image: "/images/osn_media_real.jpg",
    description: "Designed scalable cloud architecture for Middle Eastern media delivery, implementing rigorous Datadog monitoring for seamless streaming.",
  },
  {
    name: "ACE Hours",
    url: "https://acehours.com/",
    category: "Cloud Deployment & Maintenance",
    tools: "CI/CD, AWS EC2, S3, Docker, GitHub Actions",
    image: "/images/ace_hours_real.jpg",
    description: "Led cloud deployment strategies for the ACE Hours SaaS platform, utilizing EC2, S3, and GitHub Actions to automate testing and ensure security.",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`, // Use actual scroll width
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Clean up (optional, good practice)
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projectData.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <img src={`https://www.google.com/s2/favicons?domain=${project.url}&sz=64`} alt={`${project.name} logo`} style={{ width: '20px', height: '20px', borderRadius: '4px' }} />
                      {project.name}
                    </h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
                <p className="work-description" style={{ fontSize: '13px', marginTop: '15px', color: '#ccc', lineHeight: '1.6' }}>{project.description}</p>
                <a href={project.url} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', marginTop: '15px', fontSize: '13px', color: 'var(--accentColor)', textDecoration: 'none', fontWeight: 'bold' }}>
                  Visit Website ↗
                </a>
              </div>
              <WorkImage image={project.image} alt={project.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
