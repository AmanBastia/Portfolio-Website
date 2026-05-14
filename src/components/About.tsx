import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I am an experienced DevOps and Site Reliability Engineer with a strong
          background in designing, deploying, and maintaining highly available
          AWS cloud infrastructure for customer-facing platforms. My expertise
          includes managing CI/CD pipelines, automating infrastructure with
          Terraform, containerizing applications using Docker, and supporting
          Kubernetes workloads. I have a proven track record in incident
          management, root cause analysis, and optimizing system performance and
          reliability, with hands-on experience in monitoring and observability
          using Prometheus, Grafana, and AWS CloudWatch. I hold a degree in
          Computer Science & Engineering from GIET University and hold multiple
          AWS, Terraform, Docker, and Google Cloud certifications.
        </p>
      </div>
    </div>
  );
};

export default About;
