import React from "react";
import { Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

import Icon from "../Icon";
import "./post-navigation.css";

/** One side of the navigation: a neighbouring post, or the archive. */
function NavigationCard({ post, direction }) {
  const isNext = direction === "next";
  const image = getImage(post?.featuredImage);

  return (
    <Link
      to={post ? post.slug : "/posts/"}
      rel={post ? (isNext ? "next" : "prev") : undefined}
      className={`post-nav__card post-nav__card--${direction}`}
    >
      <span className="post-nav__media" aria-hidden="true">
        {image ? (
          <GatsbyImage image={image} alt="" imgClassName="post-nav__img" />
        ) : (
          <Icon name="book" />
        )}
      </span>

      <span className="post-nav__body">
        <span className="post-nav__label">
          {!isNext && <Icon name="arrow-right" className="post-nav__arrow" />}
          {post ? (isNext ? "Next post" : "Previous post") : "All posts"}
          {isNext && <Icon name="arrow-right" className="post-nav__arrow" />}
        </span>
        <span className="post-nav__title">
          {post ? post.title : "Browse everything I have written"}
        </span>
        {post && <span className="post-nav__date">{post.date}</span>}
      </span>
    </Link>
  );
}

/**
 * Links to the older and the newer post at the end of an article.
 *
 * `previous` is the older post and `next` the newer one, in the shape produced
 * by `toPostCard`. The first and the last post have only one neighbour; the
 * other side then links to the archive, so there is always somewhere to go.
 */
export default function PostNavigation({ previous, next }) {
  return (
    <nav className="post-nav" aria-label="More posts">
      <NavigationCard post={previous} direction="previous" />
      <NavigationCard post={next} direction="next" />
    </nav>
  );
}
