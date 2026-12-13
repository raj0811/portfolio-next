import type { Metadata } from "next";
import { pageMetadata } from "@/app/seo";
import DetailMotion from "@/Components/DetailMotion";
import { GlassLink } from "@/Components/GlassTransition";
import { ArrowDown, ArrowRight, CheckCircle2, CloudUpload, Code2, GitBranch, GitPullRequest, Server, ShieldCheck } from "lucide-react";
import { Tags } from "@/Components/PortfolioVisuals";
import ScalingDemo from "@/Components/ScalingDemo";

export const metadata: Metadata = pageMetadata({
  title: "DevOps & Scalability",
  description: "Raj Barmaiya’s AWS deployment workflow, load balancing, Auto Scaling, and fixed outbound IP design for payment integrations.",
  path: "/devops",
});

const docs = {
  source: "https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CodestarConnectionSource.html",
  approvals: "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html",
  deploy: "https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-Beanstalk.html",
  build: "https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html",
  bundle: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/applications-sourcebundle.html",
  secrets: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/AWSHowTo.secrets.env-vars.html",
  alb: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environments-cfg-alb.html",
  scaling: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html",
  https: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html",
  nat: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html",
  natResilience: "https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html",
  s3: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html",
  ses: "https://docs.aws.amazon.com/ses/latest/dg/creating-identities.html",
  sqs: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html",
  nginx: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/nodejs-platform-proxy.html",
};

const pipeline = [
  { title: "Push to GitHub", detail: "Commit lands on the release branch.", icon: GitBranch },
  { title: "Source", detail: "CodeConnections fetches that revision.", icon: GitPullRequest },
  { title: "Approve build", detail: "Review the source revision.", icon: ShieldCheck, approval: true },
  { title: "Build & test", detail: "CodeBuild produces the deployment bundle.", icon: Code2 },
  { title: "Deploy to QA", detail: "Elastic Beanstalk deploys the bundle. Run smoke tests.", icon: Server },
  { title: "Approve production", detail: "Review QA results and approve the release.", icon: CheckCircle2, approval: true },
  { title: "Deploy to production", detail: "Elastic Beanstalk deploys the same bundle.", icon: CloudUpload },
];

const pipelineSetup = [
  {
    title: "Create the two environments",
    detail: "Create an Elastic Beanstalk application with separate QA and production web-server environments. For a Node.js backend, choose a supported Node.js platform and match its runtime in CodeBuild. Give each environment its own database, credentials and service configuration.",
  },
  {
    title: "Connect the GitHub repository",
    detail: "In CodePipeline, add a GitHub source action backed by AWS CodeConnections. Authorise the GitHub App for the repository, confirm the connection is Available, and select the branch to watch.",
  },
  {
    title: "Add the approvals and build",
    detail: "Add a manual approval after Source. Configure CodeBuild to use CodePipeline input and output artifacts. Run dependency installation, tests and the build, then package the files Beanstalk needs with package.json and any Procfile at the bundle root.",
  },
  {
    title: "Promote the same artifact",
    detail: "Add an Elastic Beanstalk deploy action with your application name and QA environment name. Run smoke tests against QA, then pause for the production approval. Point the production deploy action to the same build artifact and the production environment. Keep the previous working application version available for rollback.",
  },
];

const deploymentIssues = [
  { issue: "Source stays pending", action: "Complete the GitHub App authorisation and verify the repository and branch configured in CodePipeline." },
  { issue: "Build passes but deployment fails", action: "Open the bundle and check its root structure, runtime version, start command and production dependencies. Use the Beanstalk deployment logs to identify the failing step." },
  { issue: "nginx returns 502 or a target is unhealthy", action: "Confirm the process starts, listens on the configured port and serves the health-check path. Check nginx, application logs, and the target group’s health reason." },
  { issue: "Secret lookup is denied or stale", action: "Check the ARN and the EC2 instance profile’s Secrets Manager and KMS access. Refresh environment variables after rotation so older and newly launched instances agree." },
];

const services = [
  { name: "Amazon S3", use: "Store uploads, product images, reports, backups and pipeline artifacts outside EC2. Keep buckets private, encrypt objects at rest, require HTTPS and scope bucket access by role. Use short-lived presigned URLs for authorised direct uploads or downloads.", href: docs.s3, label: "S3 security best practices" },
  { name: "Amazon SES", use: "Send transactional email such as receipts, order updates and account messages. Verify the sending identity, configure DKIM, and check the environment’s sending access and bounce handling.", href: docs.ses, label: "SES identity setup" },
  { name: "Amazon SQS", use: "Queue webhook processing or other background work so the API can respond quickly. Standard queues can redeliver messages, so make consumers idempotent, delete only after success and route repeatedly failing work to a dead-letter queue.", href: docs.sqs, label: "SQS delivery behaviour" },
  { name: "EC2 and Elastic Beanstalk", use: "EC2 provides the compute instances. Beanstalk handles application versions, deployment and health, and wires the EC2 fleet to the load balancer and Auto Scaling group in a load-balanced environment.", href: docs.alb, label: "Beanstalk load balancer configuration" },
  { name: "nginx", use: "On the Beanstalk Node.js platform, nginx acts as the reverse proxy in front of the app process. Match the proxy upstream to the app’s listening port and check both log streams when diagnosing startup failures.", href: docs.nginx, label: "Beanstalk Node.js proxy" },
  { name: "AWS Certificate Manager", use: "Manage the TLS certificate for the service hostname. Attach the certificate to the ALB’s HTTPS listener and keep domain validation in place for renewal.", href: docs.https, label: "ALB HTTPS listener" },
];

const buildspec = `version: 0.2
phases:
  install:
    commands:
      - npm ci
  build:
    commands:
      - npm test
      - npm run build
artifacts:
  files:
    - package.json
    - package-lock.json
    - dist/**/*
    - Procfile
    - .platform/**/*
    - .ebextensions/**/*
`;

function DocLink({ href, children }: { href: string; children: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">{children}</a>;
}

export default function DevOpsPage() {
  return (
    <main className="reference-detail wrap pt-6 pb-16 sm:pt-9 sm:pb-20">
      <GlassLink data-back href="/#approach" className="mb-5 inline-flex min-h-11 items-center font-medium text-accent hover:underline">Back to portfolio</GlassLink>
      <header className="mb-6 max-w-[75ch]">
        <h1 className="text-[clamp(2rem,5.5vw,3.5rem)]">DevOps &amp; <em className="accent-word">Scalability</em></h1>
        <p className="mt-3 mb-4 text-muted">
          I’ve used AWS to deploy and operate backend applications. My experience includes EC2, Elastic Beanstalk, CI/CD pipelines, load balancers, nginx and AWS Certificate Manager. I’ve also worked with S3 for storage, SES for email and SQS for asynchronous jobs.
        </p>
        <Tags items={["EC2", "Elastic Beanstalk", "CI/CD", "Load Balancing", "nginx", "Certificate Manager", "S3", "SES", "SQS"]} />
      </header>

      <nav aria-label="On this page" className="mb-8 flex flex-wrap gap-x-4 gap-y-1 border-b border-line pb-3 text-sm font-semibold text-accent">
        <a href="#pipeline" className="inline-flex min-h-11 items-center hover:underline">CI/CD pipeline</a>
        <a href="#environments" className="inline-flex min-h-11 items-center hover:underline">Environments &amp; secrets</a>
        <a href="#scaling" className="inline-flex min-h-11 items-center hover:underline">Load balancing &amp; scaling</a>
        <a href="#fixed-ip" className="inline-flex min-h-11 items-center hover:underline">Fixed outbound IP</a>
        <a href="#services" className="inline-flex min-h-11 items-center hover:underline">AWS services</a>
      </nav>

      <div className="space-y-10 sm:space-y-12">
        <section id="pipeline" aria-labelledby="pipeline-title">
          <h2 id="pipeline-title" className="mb-2 text-xl sm:text-2xl">My GitHub-to-Beanstalk pipeline</h2>
          <p className="max-w-[76ch] text-muted">
            A push starts the source stage. One manual approval gates the build, and a second gates production after QA. The production stage receives the bundle tested in QA.
          </p>
          <figure className="mt-4 rounded-2xl border border-line bg-raised/50 p-3 sm:p-5">
            <figcaption className="mb-3 text-sm font-semibold">Release flow, from source revision to production</figcaption>
            <ol role="list" className="flex flex-col gap-1.5 lg:flex-row">
              {pipeline.map(({ title, detail, icon: Icon, approval }, index) => (
                <li key={title} className="flex min-w-0 flex-col items-center gap-1.5 lg:flex-1 lg:flex-row">
                  {index > 0 && (
                    <>
                      <ArrowDown aria-hidden="true" className="size-4 shrink-0 text-muted lg:hidden" />
                      <ArrowRight aria-hidden="true" className="hidden size-3.5 shrink-0 text-muted lg:block" />
                    </>
                  )}
                  <div className={`flex w-full min-w-0 flex-1 items-start gap-2 rounded-xl border p-2.5 lg:flex-col lg:self-stretch ${approval ? "border-violet bg-page" : "border-line bg-surface"}`}>
                    <Icon aria-hidden="true" className={`size-4 shrink-0 ${approval ? "text-violet" : "text-accent"}`} />
                    <div>
                      <p className="text-sm leading-snug font-semibold">{title}</p>
                      <p className="mt-1 text-xs leading-snug text-muted">{detail}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </figure>
          <h3 className="mt-6 mb-3 text-lg">Configure the pipeline</h3>
          <ol className="grid list-decimal gap-x-8 gap-y-4 pl-6 sm:grid-cols-2">
            {pipelineSetup.map(({ title, detail }) => (
              <li key={title} className="pl-1 marker:font-mono marker:text-accent">
                <p className="font-semibold">{title}</p><p className="mt-1 text-sm text-muted">{detail}</p>
              </li>
            ))}
          </ol>
          <details className="mt-5 rounded-xl border border-line bg-surface p-4">
            <summary className="cursor-pointer font-semibold text-accent">Example buildspec for a compiled Node.js backend</summary>
            <p className="mt-2 text-sm text-muted">This example assumes your test and build scripts exist, the compiled output is in dist, and the included Procfile starts that output. Match the CodeBuild runtime to the Beanstalk platform.</p>
            <pre tabIndex={0} aria-label="Example buildspec.yml" className="mt-3 overflow-auto rounded-lg border border-line bg-page p-3 font-mono text-xs leading-relaxed sm:text-sm"><code>{buildspec}</code></pre>
          </details>
          <div className="mt-2 flex flex-wrap gap-x-4">
            <DocLink href={docs.source}>GitHub source action</DocLink>
            <DocLink href={docs.approvals}>Manual approvals</DocLink>
            <DocLink href={docs.build}>CodeBuild buildspec</DocLink>
            <DocLink href={docs.bundle}>Bundle structure</DocLink>
            <DocLink href={docs.deploy}>Beanstalk deployment</DocLink>
          </div>
        </section>

        <section id="environments" aria-labelledby="environments-title">
          <h2 id="environments-title" className="mb-2 text-xl sm:text-2xl">Beanstalk environments and secrets</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <article className="rounded-xl border border-line bg-surface p-4">
              <h3 className="text-base">Environment configuration</h3>
              <p className="mt-2 text-muted">Keep QA and production settings with their environments. In Beanstalk, edit <strong>Configuration → Updates, monitoring, and logging → Runtime environment variables</strong>. Use plain text for non-secret values such as APP_ENV and keep QA on sandbox payment credentials.</p>
            </article>
            <article className="rounded-xl border border-line bg-surface p-4">
              <h3 className="text-base">AWS Secrets Manager</h3>
              <p className="mt-2 text-muted">Create separate secrets per environment. On a supported Beanstalk platform, choose Secrets Manager as the runtime variable source and reference the secret ARN. Grant the environment’s EC2 instance profile <code className="text-sm wrap-anywhere">secretsmanager:GetSecretValue</code> for that ARN and applicable KMS decrypt access. Refresh the environment’s values after rotation.</p>
            </article>
          </div>
          <p className="mt-3 max-w-[76ch] text-muted">Keep secret values out of Git, build artifacts and logs. Give the pipeline, build, and runtime roles the permissions needed for their own jobs. Keep schema changes compatible across the previous and current app versions during rollout.</p>
          <DocLink href={docs.secrets}>Beanstalk environment secrets</DocLink>
          <h3 className="mt-5 mb-3 text-lg">Problems to check during a rollout</h3>
          <dl className="grid gap-3 sm:grid-cols-2">
            {deploymentIssues.map(({ issue, action }) => (
              <div key={issue} className="rounded-xl border border-line bg-surface p-4">
                <dt className="font-semibold">{issue}</dt>
                <dd className="mt-1 text-sm text-muted">{action}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="scaling" aria-labelledby="scaling-title">
          <h2 id="scaling-title" className="mb-2 text-xl sm:text-2xl">Load balancing and scaling</h2>
          <p className="max-w-[76ch] text-muted">An Application Load Balancer (ALB) receives web traffic and routes requests to healthy targets. An EC2 Auto Scaling group launches or removes instances according to its scaling policy and capacity limits.</p>
          <ScalingDemo />
          <h3 className="mt-6 mb-2 text-lg">Configure the load-balanced environment</h3>
          <ol className="max-w-[80ch] list-decimal space-y-2 pl-6 text-muted">
            <li>Choose a load-balanced Beanstalk environment with an Application Load Balancer. For a public API, put the ALB in public subnets across Availability Zones and keep the app instances in private subnets.</li>
            <li>Configure the HTTPS listener with an ACM certificate for your domain. Forward requests to the application target group, and allow traffic to the application from the ALB’s security group.</li>
            <li>Set the target group health check to a fast endpoint such as <code className="font-mono text-sm">/health</code>. Check that nginx forwards to the app’s port and that new instances pass the check before receiving traffic.</li>
            <li>Set minimum and maximum capacity and a scaling policy based on measured CPU or requests per target. Tune warm-up and monitor latency, errors and backlog as capacity changes.</li>
          </ol>
          <div className="mt-2 flex flex-wrap gap-x-4">
            <DocLink href={docs.alb}>Beanstalk ALB setup</DocLink>
            <DocLink href={docs.https}>HTTPS listener</DocLink>
            <DocLink href={docs.scaling}>Auto Scaling target tracking</DocLink>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <article className="rounded-xl border border-line bg-surface p-4">
              <h3 className="text-base">Single instance and vertical scaling</h3>
              <p className="mt-2 text-muted">A single instance runs the app on one machine. It suits a demo, internal service or early workload with steady traffic and tolerance for downtime. Vertical scaling gives the machine more CPU or memory, but resizing or replacing it can interrupt service.</p>
            </article>
            <article className="rounded-xl border border-line bg-surface p-4">
              <h3 className="text-base">Load balancing and horizontal scaling</h3>
              <p className="mt-2 text-muted">Use multiple instances for bursty production traffic such as checkout or webhook APIs. Horizontal scaling adds instances behind the ALB. Keep sessions, files and jobs in shared storage so any healthy instance can handle a request.</p>
            </article>
          </div>
        </section>

        <section id="fixed-ip" aria-labelledby="fixed-ip-title">
          <h2 id="fixed-ip-title" className="mb-2 text-xl sm:text-2xl">One outbound IP across instances</h2>
          <p className="max-w-[76ch] text-muted">
            If a payment gateway such as CCAvenue asks to allowlist a server IP, it needs the public source IP of the calls your app makes. Put the app instances in private subnets and route their outbound IPv4 traffic through a public NAT gateway with one Elastic IP. Every instance uses that IP when it reaches the gateway over the internet.
          </p>
          <figure className="mt-4 rounded-xl border border-line bg-surface p-4">
            <figcaption className="mb-3 text-sm font-semibold">Outbound payment API request</figcaption>
            <ol role="list" className="flex flex-wrap items-center gap-2 text-sm">
              {["Private EC2 instances", "Public NAT gateway", "Elastic IP", "Payment gateway API"].map((label, index) => (
                <li key={label} className="flex items-center gap-2">
                  {index > 0 && <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-muted" />}
                  <span className="rounded-lg border border-line bg-page px-3 py-2">{label}</span>
                </li>
              ))}
            </ol>
          </figure>
          <p className="mt-3 max-w-[76ch] text-muted">For this one-IP design, point each application subnet’s IPv4 default route to the same public NAT gateway. Its public subnet needs an internet gateway route. Ask the payment provider to allowlist the Elastic IP and verify the outbound address from each private subnet. Incoming requests still use the ALB.</p>
          <p className="mt-3 max-w-[76ch] text-muted">A shared zonal NAT depends on one Availability Zone for egress. If the provider accepts multiple addresses, a NAT gateway and Elastic IP per zone can keep egress available during an AZ failure. Register all those IPs with the provider before routing traffic through them.</p>
          <div className="mt-2 flex flex-wrap gap-x-4">
            <DocLink href={docs.nat}>Public NAT and Elastic IP</DocLink>
            <DocLink href={docs.natResilience}>NAT across Availability Zones</DocLink>
          </div>
        </section>

        <section id="services" aria-labelledby="services-title">
          <h2 id="services-title" className="mb-3 text-xl sm:text-2xl">How the AWS services fit together</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map(({ name, use, href, label }) => (
              <article key={name} className="flex flex-col rounded-xl border border-line bg-surface p-4">
                <h3 className="text-base">{name}</h3>
                <p className="mt-2 grow text-muted">{use}</p>
                <div className="mt-1"><DocLink href={href}>{label}</DocLink></div>
              </article>
            ))}
          </div>
        </section>
      </div>
      <DetailMotion />
    </main>
  );
}
