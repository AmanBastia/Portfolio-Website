import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br />
          experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Service Delivery Engineer</h4>
                <h5>Tata Elxsi</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Administered and optimized AWS cloud infrastructure including EC2,
              S3, VPC, RDS, DynamoDB, and IAM. Led incident management for
              high-priority production issues ensuring resolution within SLA
              timelines. Implemented real-time monitoring and alerting using
              Grafana and AWS CloudWatch. Automated operational workflows using
              Terraform and Python.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Cloud & DevOps Engineer</h4>
                <h5>Ace Hours</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Developed a Python-based predictive analytics model to forecast
              GST collections using financial indicators. Deployed and managed
              workloads on AWS EC2 and S3, ensuring scalable and reliable
              execution. Used AWS CloudWatch for monitoring application
              performance and troubleshooting system issues.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>DevOps Engineer | SRE</h4>
                <h5>Boon.ai</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Own end-to-end DevOps and SRE operations for two live,
              customer-facing platforms serving India and Gulf regions. Design,
              deploy, and maintain highly available AWS infrastructure. Build and
              manage CI/CD pipelines, lead production deployments, containerize
              applications using Docker, and implement observability using
              Prometheus, Grafana, and CloudWatch.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
