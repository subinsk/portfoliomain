import React from 'react';
import styled from 'styled-components';
import { GetStaticProps } from 'next';
import { Layout, Hero, About, Jobs, Featured, Projects, HireMe, Contact } from '@components';
import { getContentByDirectory, ContentItem } from '../../lib/markdown';

const StyledMainContainer = styled.main`
  counter-reset: section;
`;

interface IndexProps {
  jobsData: ContentItem[];
  featuredData: ContentItem[];
  projectsData: ContentItem[];
}

const IndexPage: React.FC<IndexProps> = ({ jobsData, featuredData, projectsData }) => (
  <Layout>
    <StyledMainContainer className="fillHeight">
      <Hero />
      <About />
      <HireMe />
      <Jobs jobsData={jobsData} />
      <Featured featuredData={featuredData} />
      <Projects projectsData={projectsData} />
      <Contact />
    </StyledMainContainer>
  </Layout>
);

export const getStaticProps: GetStaticProps<IndexProps> = async () => {
  const jobsData = await getContentByDirectory('jobs', 'date', 'desc');
  const featuredData = await getContentByDirectory('featured', 'date', 'asc');
  const projectsData = await getContentByDirectory('projects', 'date', 'desc');

  // Filter projects that should be shown
  const filteredProjects = projectsData.filter(
    p => p.frontmatter.showInProjects !== false,
  );

  return {
    props: {
      jobsData,
      featuredData,
      projectsData: filteredProjects,
    },
  };
};

export default IndexPage;
