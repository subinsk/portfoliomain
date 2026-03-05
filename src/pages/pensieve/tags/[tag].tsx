import React from 'react';
import Link from 'next/link';
import Head from 'next/head';
import kebabCase from 'lodash/kebabCase';
import { GetStaticProps, GetStaticPaths } from 'next';
import styled from 'styled-components';
import { Layout } from '@components';
import { getAllTags, getPostsByTag, ContentItem } from '../../../../lib/markdown';

const StyledTagsContainer = styled.main`
  max-width: 1000px;

  a {
    ${({ theme }) => theme.mixins.inlineLink};
  }

  h1 {
    ${({ theme }) => theme.mixins.flexBetween};
    margin-bottom: 50px;

    a {
      font-size: var(--fz-lg);
      font-weight: 400;
    }
  }

  ul {
    li {
      font-size: 24px;
      h2 {
        font-size: inherit;
        margin: 0;
        a {
          color: var(--light-slate);
        }
      }
      .subtitle {
        color: var(--slate);
        font-size: var(--fz-sm);

        .tag {
          margin-right: 10px;
        }
      }
    }
  }
`;

interface TagPageProps {
  tag: string;
  posts: ContentItem[];
}

const TagPage: React.FC<TagPageProps> = ({ tag, posts }) => {
  return (
    <Layout>
      <Head>
        <title>Tagged: #{tag} | Subin S K</title>
      </Head>

      <StyledTagsContainer>
        <span className="breadcrumb">
          <span className="arrow">&larr;</span>
          <Link href="/pensieve">All memories</Link>
        </span>

        <h1>
          <span>#{tag}</span>
          <span>
            <Link href="/pensieve/tags">View all tags</Link>
          </span>
        </h1>

        <ul className="fancy-list">
          {posts.map((post, i) => {
            const { title, slug, date, tags } = post.frontmatter;
            return (
              <li key={i}>
                <h2>
                  <Link href={slug}>{title}</Link>
                </h2>
                <p className="subtitle">
                  <time>
                    {new Date(date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                  <span>&nbsp;&mdash;&nbsp;</span>
                  {tags &&
                    tags.length > 0 &&
                    tags.map((t: string, j: number) => (
                      <Link key={j} href={`/pensieve/tags/${kebabCase(t)}/`} className="tag">
                        #{t}
                      </Link>
                    ))}
                </p>
              </li>
            );
          })}
        </ul>
      </StyledTagsContainer>
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const tags = await getAllTags();
  const paths = tags.map(tag => ({
    params: { tag: kebabCase(tag.fieldValue) },
  }));

  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<TagPageProps> = async ({ params }) => {
  const tag = params?.tag as string;
  const posts = await getPostsByTag(tag);

  // Find the original tag name
  const allTags = await getAllTags();
  const originalTag = allTags.find(t => kebabCase(t.fieldValue) === tag);

  return {
    props: {
      tag: originalTag?.fieldValue || tag,
      posts,
    },
  };
};

export default TagPage;
