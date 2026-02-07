export type Form = {
  jobCatalogId: string,
  shortIntroduction: string,
  relatedExperiences: Experience[],
};

type Experience = {
  title: string;
  period: string;
};