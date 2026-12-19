import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('presents the career story and measurable impact', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { name: /sivaram p.*data engineer/i })
  ).toBeInTheDocument();
  expect(screen.getAllByText(/HDFC Bank/)[0]).toBeInTheDocument();
  expect(screen.getByText(/SecureKloud Technologies/)).toBeInTheDocument();
  expect(screen.getByText('35', { exact: true }).parentElement).toHaveTextContent('35%');
  expect(screen.getAllByText('99.5', { exact: true }).length).toBeGreaterThan(0);
});

test('offers the Word resume as a direct download', () => {
  render(<App />);
  const resume = screen.getByRole('link', { name: /download resume \(docx\)/i });
  expect(resume).toHaveAttribute('href', '/Sivaram_P_Resume.docx');
  expect(resume).toHaveAttribute('download');
});

test('highlights projects and links to the public dashboard repository', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { name: /credit bureau & risk analytics/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /table load orchestration/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /view upi fraud alerts dashboard on github/i })
  ).toHaveAttribute(
    'href',
    'https://github.com/Avisivaram/upi-fraud-alerts-dashboard'
  );
});

test('each project reveals its own technical breakdown on demand', () => {
  render(<App />);
  const cases = [
    ['Credit Bureau & Risk Analytics', /how i improved pipeline performance/i, /partitioned the data/i],
    ['Table Load Orchestration', /how a scheduled load runs/i, /duplicate keys/i],
    ['UPI Fraud Alerts Dashboard', /how i handled overlapping alerts/i, /only once in the overall total/i],
  ];
  for (const [name, title, detail] of cases) {
    const project = within(screen.getByRole('article', { name }));
    const toggle = project.getByText(title);
    const explanation = project.getByText(detail);
    expect(explanation).not.toBeVisible();
    fireEvent.click(toggle);
    expect(explanation).toBeVisible();
    expect(project.getAllByRole('listitem')).toHaveLength(3);
    fireEvent.click(toggle);
    expect(explanation).not.toBeVisible();
  }
});

test('provides the requested public contact methods', () => {
  render(<App />);

  const contact = screen.getByRole('region', { name: /let's make data make sense/i });
  expect(
    within(contact).getByRole('link', { name: /avisivaram@gmail\.com/i })
  ).toHaveAttribute('href', 'mailto:avisivaram@gmail.com');
  expect(
    within(contact).getByRole('link', { name: /call sivaram/i })
  ).toHaveAttribute('href', 'tel:+916382556039');
  expect(
    within(contact).getByRole('link', { name: /linkedin/i })
  ).toHaveAttribute('href', 'https://www.linkedin.com/in/sivaram-p-59221a1a4');
  expect(
    within(contact).getByRole('link', { name: /github/i })
  ).toHaveAttribute('href', 'https://github.com/Avisivaram');
});
