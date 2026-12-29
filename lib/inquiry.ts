/** Rules for the project inquiry. The form and the server route both use this file. */
export const projectTypes = [
  { value: 'web-application', label: 'Custom web application' },
  { value: 'e-commerce', label: 'E-commerce' },
  { value: 'backend', label: 'Backend development' },
  { value: 'architecture', label: 'Software architecture' },
  { value: 'infrastructure', label: 'VPS and deployment' },
  { value: 'integrations', label: 'Integrations and automation' },
  { value: 'iot', label: 'IoT and connected systems' },
  { value: 'other', label: 'Something else' },
] as const;

export type Inquiry = {
  name: string;
  email: string;
  company: string;
  type: string;
  budget: string;
  timeline: string;
  website: string;
  message: string;
};
export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

const limits: Record<keyof Inquiry, number> = { name: 100, email: 200, company: 120, type: 40, budget: 80, timeline: 80, website: 300, message: 5000 };
export const inquiryFields = Object.keys(limits) as (keyof Inquiry)[];

export function readInquiry(source: Record<string, unknown>): Inquiry {
  const read = (key: keyof Inquiry) => {
    const value = source[key];
    if (typeof value !== 'string') return '';
    // Everything except the message is a single line, which also keeps it out of email headers.
    const text = key === 'message' ? value : value.replace(/[\r\n\t]+/g, ' ');
    return text.trim();
  };
  return Object.fromEntries(inquiryFields.map((key) => [key, read(key)])) as Inquiry;
}

export function checkInquiry(inquiry: Inquiry): InquiryErrors {
  const errors: InquiryErrors = {};
  for (const key of inquiryFields) {
    if (inquiry[key].length > limits[key]) errors[key] = `Keep this under ${limits[key]} characters.`;
  }
  if (inquiry.name.length < 2) errors.name = 'Enter your name.';
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/.test(inquiry.email)) errors.email = 'Enter an email address I can reply to, such as name@company.com.';
  if (!projectTypes.some((type) => type.value === inquiry.type)) errors.type = 'Choose the closest project type.';
  if (inquiry.message.length < 20) errors.message = 'Describe the project in a sentence or two, at least 20 characters.';
  if (inquiry.website && !/^(https?:\/\/)?[^\s/]+\.[^\s]{2,}$/i.test(inquiry.website)) errors.website = 'Enter a website address, such as example.com.';
  return errors;
}

export const inquirySubject = (inquiry: Inquiry) => {
  const type = projectTypes.find((item) => item.value === inquiry.type)?.label ?? 'Project';
  return `Project inquiry: ${type}, ${inquiry.name}`;
};

export const inquiryText = (inquiry: Inquiry) =>
  [
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    inquiry.company ? `Company: ${inquiry.company}` : null,
    `Project type: ${projectTypes.find((item) => item.value === inquiry.type)?.label ?? ''}`,
    inquiry.budget ? `Budget: ${inquiry.budget}` : null,
    inquiry.timeline ? `Timeline: ${inquiry.timeline}` : null,
    inquiry.website ? `Website: ${inquiry.website}` : null,
    '',
    inquiry.message,
  ]
    .filter((line): line is string => typeof line === 'string')
    .join('\n');
