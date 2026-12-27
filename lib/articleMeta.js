import { SOURCES } from '@/lib/site';

export const ARTICLE_META = {
  'what-is-adhd-masking': {
    related: ['adhd-in-women', 'inattentive-adhd', 'adhd-and-burnout'],
    sources: [SOURCES.nhsAdultAdhd, SOURCES.niceNg87, SOURCES.asrsHarvard],
    citation:
      'The NHS notes that ADHD is recognised less often in women, partly because inattentive symptoms can be harder to spot ([NHS: ADHD in adults](https://www.nhs.uk/conditions/adhd-adults/)). NICE guideline NG87 covers recognition and diagnosis of ADHD in adults ([NICE NG87](https://www.nice.org.uk/guidance/ng87)).',
  },
  'adhd-in-adults-late-diagnosis': {
    related: ['what-does-adhd-assessment-involve', 'how-to-talk-to-your-gp-about-adhd', 'what-is-adhd-masking'],
    sources: [SOURCES.nhsAdultAdhd, SOURCES.niceNg87, SOURCES.nhsChoices],
    citation:
      'Adult ADHD is recognised by the NHS, and symptoms usually start before the age of 12 ([NHS: ADHD in adults](https://www.nhs.uk/conditions/adhd-adults/)). If you are seeking a first assessment as an adult in England, the NHS also explains your choices at the point of referral ([Your choices in the NHS](https://www.nhs.uk/using-the-nhs/about-the-nhs/your-choices-in-the-nhs/)).',
  },
  'adhd-vs-anxiety': {
    related: ['adhd-and-emotional-dysregulation', 'adhd-and-sleep', 'adhd-and-burnout'],
    sources: [SOURCES.nhsAdultAdhd, SOURCES.nhsAnxiety, SOURCES.niceNg87],
    citation:
      'The NHS advises GPs to consider other conditions that can cause similar symptoms, including anxiety ([NHS: ADHD in adults](https://www.nhs.uk/conditions/adhd-adults/)). For a plain-language overview of anxiety itself, see [NHS: generalised anxiety disorder in adults](https://www.nhs.uk/mental-health/conditions/generalised-anxiety-disorder-gad/).',
  },
  'what-does-adhd-assessment-involve': {
    related: ['how-to-talk-to-your-gp-about-adhd', 'adhd-in-adults-late-diagnosis', 'adhd-in-women'],
    sources: [SOURCES.nhsAdultAdhd, SOURCES.nhsChoices, SOURCES.niceNg87],
    citation:
      'In the UK, an adult ADHD assessment usually follows a GP appointment and is carried out by a specialist such as a psychiatrist ([NHS: ADHD in adults](https://www.nhs.uk/conditions/adhd-adults/)). NICE NG87 sets out how ADHD should be recognised, diagnosed, and managed ([NICE NG87](https://www.nice.org.uk/guidance/ng87)).',
  },
  'adhd-in-women': {
    related: ['what-is-adhd-masking', 'inattentive-adhd', 'adhd-vs-anxiety'],
    sources: [SOURCES.nhsAdultAdhd, SOURCES.niceNg87],
    citation:
      'The NHS states that ADHD is thought to be recognised less often in women than men, and that women more commonly have inattentive symptoms ([NHS: ADHD in adults](https://www.nhs.uk/conditions/adhd-adults/)).',
  },
  'how-to-talk-to-your-gp-about-adhd': {
    related: ['what-does-adhd-assessment-involve', 'adhd-in-adults-late-diagnosis', 'what-is-adhd-masking'],
    sources: [SOURCES.nhsAdultAdhd, SOURCES.nhsChoices, SOURCES.niceNg87],
    citation:
      'If ADHD symptoms are affecting your studies, work, or relationships, the NHS advises making an appointment with a GP ([NHS: ADHD in adults](https://www.nhs.uk/conditions/adhd-adults/)). In England, you can also read about choosing a provider at referral ([Your choices in the NHS](https://www.nhs.uk/using-the-nhs/about-the-nhs/your-choices-in-the-nhs/)).',
  },
  'adhd-and-burnout': {
    related: ['what-is-adhd-masking', 'adhd-and-sleep', 'adhd-and-emotional-dysregulation'],
    sources: [SOURCES.nhsAdultAdhd, SOURCES.nhsDepression, SOURCES.niceNg87],
    citation:
      'ADHD commonly co-occurs with depression and anxiety, which can complicate a picture that already looks like exhaustion ([NHS: ADHD in adults](https://www.nhs.uk/conditions/adhd-adults/); [NHS: Depression in adults](https://www.nhs.uk/mental-health/conditions/depression-in-adults/overview/)).',
  },
  'inattentive-adhd': {
    related: ['adhd-in-women', 'what-is-adhd-masking', 'adhd-vs-anxiety'],
    sources: [SOURCES.nhsAdultAdhd, SOURCES.niceNg87, SOURCES.asrsHarvard],
    citation:
      'Inattentive signs described by the NHS include being easily distracted or forgetful, finding it hard to organise time, and losing things often ([NHS: ADHD in adults](https://www.nhs.uk/conditions/adhd-adults/)). Screening tools such as the WHO ASRS v1.1 are a starting point for recognition, not a diagnosis ([WHO ASRS v1.1](https://www.hcp.med.harvard.edu/ncs/asrs.php)).',
  },
  'adhd-and-sleep': {
    related: ['adhd-vs-anxiety', 'adhd-and-burnout', 'adhd-and-emotional-dysregulation'],
    sources: [SOURCES.nhsAdultAdhd, SOURCES.nhsSleep, SOURCES.niceNg87],
    citation:
      'The NHS notes that getting enough sleep matters when managing ADHD, including a regular bedtime and a quiet, dark bedroom ([NHS: ADHD in adults](https://www.nhs.uk/conditions/adhd-adults/)). General sleep advice is also available from the NHS ([Sleep and tiredness](https://www.nhs.uk/live-well/sleep-and-tiredness/)).',
  },
  'adhd-and-emotional-dysregulation': {
    related: ['adhd-vs-anxiety', 'adhd-in-women', 'adhd-and-burnout'],
    sources: [SOURCES.nhsAdultAdhd, SOURCES.niceNg87, SOURCES.nhsAnxiety],
    citation:
      'NICE NG87 covers ADHD diagnosis and management in adults, including the need for a full clinical assessment rather than a checklist alone ([NICE NG87](https://www.nice.org.uk/guidance/ng87)). If emotional symptoms are prominent, a GP may also consider anxiety or depression alongside ADHD ([NHS: ADHD in adults](https://www.nhs.uk/conditions/adhd-adults/)).',
  },
};
