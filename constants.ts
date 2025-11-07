import { Question, MaturityLevel, NISTPillar } from './types';

export const NIST_PILLARS: NISTPillar[] = [
  NISTPillar.Identify,
  NISTPillar.Protect,
  NISTPillar.Detect,
  NISTPillar.Respond,
  NISTPillar.Recover,
];

export const MATURITY_LEVELS: MaturityLevel[] = [
  {
    level: 1,
    title: 'Initial',
    description: 'Processes are unpredictable, poorly controlled, and reactive.',
  },
  {
    level: 2,
    title: 'Managed',
    description: 'Processes are characterized for projects and are often reactive.',
  },
  {
    level: 3,
    title: 'Defined',
    description: 'Processes are characterized for the organization and are proactive.',
  },
  {
    level: 4,
    title: 'Quantitatively Managed',
    description: 'Processes are measured and controlled.',
  },
  {
    level: 5,
    title: 'Optimizing',
    description: 'Focus is on continuous process improvement.',
  },
];

export const ASSESSMENT_QUESTIONS: Question[] = [
  // Identify
  {
    id: 'id-1',
    text: 'Do you maintain an inventory of all AI models, systems, and the data they use?',
    category: NISTPillar.Identify,
    explanation: 'This involves cataloging all AI assets, including models, data pipelines, and supporting infrastructure, to understand the scope of your AI ecosystem. It is the first step toward managing risks.',
    example: 'A financial institution maintains a central repository listing all machine learning models used for credit scoring, including data sources, model versions, and owners.'
  },
  {
    id: 'id-2',
    text: 'Have you assessed the potential business impact if your critical AI systems were to fail or be compromised?',
    category: NISTPillar.Identify,
    explanation: 'A business impact analysis (BIA) for AI systems helps prioritize security efforts by identifying critical systems and understanding the consequences of their disruption, such as financial loss or reputational damage.',
    example: 'An e-commerce company determines that its recommendation engine being offline for an hour would result in a projected $100,000 loss in sales, classifying it as a critical system.'
  },
  {
    id: 'id-3',
    text: 'Are there formal policies and procedures for governing the development and deployment of AI systems?',
    category: NISTPillar.Identify,
    explanation: 'Establishing clear governance frameworks ensures that AI development aligns with security policies, ethical guidelines, and regulatory requirements. This includes roles, responsibilities, and review processes.',
    example: 'A healthcare provider has a documented AI governance policy that requires ethics committee review and security sign-off before any new diagnostic AI tool is deployed.'
  },
  // Protect
  {
    id: 'protect-1',
    text: 'Is access to AI models, training data, and development environments strictly controlled and based on the principle of least privilege?',
    category: NISTPillar.Protect,
    explanation: 'Limiting access to sensitive AI assets minimizes the risk of unauthorized modifications, data breaches, or model theft. Only individuals who require access for their job functions should be granted it.',
    example: 'Only senior data scientists have write-access to the production training dataset for the company\'s flagship AI product; other team members have read-only access.'
  },
  {
    id: 'protect-2',
    text: 'Do you use techniques to protect the confidentiality and integrity of data used for training AI models (e.g., encryption, anonymization)?',
    category: NISTPillar.Protect,
    explanation: 'Protecting training data is crucial, as it can contain sensitive information. Techniques like encryption at rest and in transit, data masking, and anonymization help prevent data leakage and misuse.',
    example: 'A tech company encrypts all customer data used for model training and applies differential privacy techniques to prevent re-identification of individuals from the model\'s outputs.'
  },
  {
    id: 'protect-3',
    text: 'Are your AI systems and underlying infrastructure regularly patched and hardened against known vulnerabilities?',
    category: NISTPillar.Protect,
    explanation: 'AI systems run on software and hardware that can have security flaws. A robust patch management program ensures that vulnerabilities are fixed promptly, reducing the attack surface.',
    example: 'The MLOps team has an automated process that scans Docker images used for AI services daily and applies security patches within 48 hours of their release.'
  },
  // Detect
  {
    id: 'detect-1',
    text: 'Do you have monitoring systems in place to detect anomalous behavior or potential attacks against your AI models (e.g., data poisoning, model evasion)?',
    category: NISTPillar.Detect,
    explanation: 'Specialized monitoring is needed to detect AI-specific attacks. This includes tracking model prediction distributions, input data characteristics, and identifying unusual patterns that could indicate an attack.',
    example: 'A security platform uses a monitoring tool that alerts the team when it detects a sudden, drastic shift in the input data distribution for their fraud detection model, which could signal an evasion attempt.'
  },
  {
    id: 'detect-2',
    text: 'Are logs from AI systems and applications collected, correlated, and regularly reviewed for security incidents?',
    category: NISTPillar.Detect,
    explanation: 'Comprehensive logging provides the necessary data for incident investigation. Logs should capture API calls, data access, model predictions, and system errors, and be analyzed by a SIEM or similar tool.',
    example: 'All API requests to a sentiment analysis model are logged, and an alert is triggered if more than 1,000 requests are made from a single IP address in one minute.'
  },
  {
    id: 'detect-3',
    text: 'Do you conduct regular security testing, such as adversarial testing or vulnerability scanning, on your AI systems?',
    category: NISTPillar.Detect,
    explanation: 'Proactive testing helps uncover weaknesses before attackers can exploit them. Adversarial testing specifically probes AI models for vulnerabilities like evasion or model inversion attacks.',
    example: 'A cybersecurity firm hires a red team to perform adversarial testing on their new image recognition AI to see if it can be tricked into misclassifying objects.'
  },
  // Respond
  {
    id: 'respond-1',
    text: 'Is there a defined incident response plan that specifically addresses security incidents involving AI systems?',
    category: NISTPillar.Respond,
    explanation: 'An AI-specific incident response plan outlines the steps to take when an AI system is compromised, such as how to quarantine a model, retrain it with clean data, or switch to a failover system.',
    example: 'When a data poisoning attack is detected, the company\'s incident response plan dictates immediately taking the model offline and rolling back to a previously validated version.'
  },
  {
    id: 'respond-2',
    text: 'Are roles and responsibilities for responding to AI security incidents clearly assigned to a specific team or individuals?',
    category: NISTPillar.Respond,
    explanation: 'Clear ownership ensures a swift and coordinated response. This includes who is responsible for technical containment, communication with stakeholders, and post-incident analysis.',
    example: 'The organization has a dedicated Cyber AI Response Team (CART) with data scientists and security engineers who are on-call for AI-related incidents.'
  },
  {
    id: 'respond-3',
    text: 'Do you analyze security incidents to understand the root cause and implement improvements to prevent recurrence?',
    category: NISTPillar.Respond,
    explanation: 'A post-mortem analysis after an incident is critical for learning and improving. This involves identifying the attack vector, the impact, and the weaknesses in defenses that allowed the attack to succeed.',
    example: 'After an attacker successfully extracted sensitive information via a model inversion attack, the team updated their data anonymization processes and added stricter query limits.'
  },
  // Recover
  {
    id: 'recover-1',
    text: 'Do you have reliable, tested backups of your AI models, critical data, and system configurations?',
    category: NISTPillar.Recover,
    explanation: 'Backups are essential for restoring AI services after a major incident, such as a ransomware attack or data corruption. The recovery process should be regularly tested to ensure its effectiveness.',
    example: 'A financial services company backs up its trading algorithm models and configurations daily to a secure, off-site location and tests the restore process quarterly.'
  },
  {
    id: 'recover-2',
    text: 'Is there a formal process for securely restoring AI systems to normal operation after a security incident?',
    category: NISTPillar.Recover,
    explanation: 'A recovery plan ensures that systems are brought back online in a controlled and secure manner. This includes verifying the integrity of models and data before redeployment and monitoring for any lingering threats.',
    example: 'The company\'s recovery plan includes a step to validate the restored model against a "golden" dataset to ensure its performance and behavior have not been altered.'
  },
  {
    id: 'recover-3',
    text: 'Do you incorporate lessons learned from security incidents into your AI development lifecycle and security strategy to improve resilience?',
    category: NISTPillar.Recover,
    explanation: 'Continuous improvement is key to long-term resilience. Insights from incidents should feedback into security policies, developer training, and the design of future AI systems to make them inherently more secure.',
    example: 'Following a model evasion incident, the company adds mandatory adversarial training and testing as a new stage in their MLOps pipeline for all future models.'
  }
];
