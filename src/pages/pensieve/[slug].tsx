import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import kebabCase from 'lodash/kebabCase';
import { GetStaticProps, GetStaticPaths } from 'next';
import styled from 'styled-components';
import { Layout } from '@components';
import { getPosts, ContentItem } from '../../../lib/markdown';

const StyledPostContainer = styled.main`
  max-width: 800px;

  .post-header {
    margin-bottom: 50px;
  }

  .tag {
    margin-right: 10px;
  }
`;

interface PostPageProps {
  post: ContentItem;
}

const PostPage: React.FC<PostPageProps> = ({ post }) => {
  const { title, date, tags } = post.frontmatter;

  return (
    <Layout>
      <Head>
        <title>{title} | Subin S K</title>
      </Head>

      <StyledPostContainer>
        <span className="breadcrumb">
          <span className="arrow">&larr;</span>
          <Link href="/pensieve">All memories</Link>
        </span>

        <div className="post-header">
          <h1 className="medium-heading">{title}</h1>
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
              tags.map((tag: string, i: number) => (
                <Link key={i} href={`/pensieve/tags/${kebabCase(tag)}/`} className="tag">
                  #{tag}
                </Link>
              ))}
          </p>
        </div>

        <div dangerouslySetInnerHTML={{ __html: post.html }} />
      </StyledPostContainer>
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  const paths = posts
    .filter(post => post.frontmatter.slug)
    .map(post => ({
      params: { slug: post.frontmatter.slug.replace(/^\/pensieve\//, '').replace(/\/$/, '') },
    }));

  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<PostPageProps> = async ({ params }) => {
  const slug = params?.slug as string;
  const posts = await getPosts();
  const post = posts.find(p => {
    const postSlug = p.frontmatter.slug?.replace(/^\/pensieve\//, '').replace(/\/$/, '');
    return postSlug === slug;
  });

  if (!post) {
    return { notFound: true };
  }

  return { props: { post } };
};

export default PostPage;
