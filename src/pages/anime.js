// NextJS Imports
import React, { useState } from "react";
import Head from "next/head";
import Link from "next/link";
// Componen Imports
import Layout from "@/components/layout";

// Styles
import utilStyles from "../styles/utils.module.css";

// Global Variables
const pageName = "recently watched animes";

// Sample reviews data with dates and ratings (out of 10)
const reviews = [
  {
    title: "attack on titan",
    info: "peak, even the ending",
    date: "2023-03-15",
    rating: 8,
  },
  {
    title: "demon slayer",
    info: "peak animation, peak character design, but meh story",
    date: "2023-01-05",
    rating: 8,
  },
  {
    title: "sword art online",
    info: "INCREDIBLELY PEAK but few understand",
    date: "2013-05-10",
    rating: 10,
  },
];

const getBackgroundColorByRating = (rating) => {
  switch (true) {
    case rating === 1:
      return "rgba(139, 0, 0, 0.5)"; // Dark Red
    case rating >= 2 && rating <= 3:
      return "rgba(255, 0, 0, 0.5)"; // Red
    case rating === 4:
      return "rgba(255, 69, 0, 0.5)"; // Orange-Red
    case rating === 5:
      return "rgba(255, 165, 0, 0.5)"; // Orange
    case rating === 6:
      return "rgba(255, 215, 0, 0.5)"; // Yellow-Orange
    case rating === 7:
      return "rgba(255, 255, 0, 0.5)"; // Yellow
    case rating === 8:
      return "rgba(144, 238, 144, 0.5)"; // Light Green-Yellow
    case rating === 9:
      return "rgba(0, 255, 0, 0.5)"; // Light Green
    case rating === 9.5:
      return "rgba(0, 128, 0, 0.5)"; // Green
    case rating === 10:
      return "rgba(0, 0, 255, 0.5)"; // Deep Green or Blue
    default:
      return "inherit"; // Default color
  }
};

const Anime = () => {
  // State to manage which review is expanded
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleReview = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div>
      <Layout>
        <Head>
          <title>{pageName}</title>
        </Head>
        <section className={utilStyles.headingMd}>
          <center>
            <Link href="https://myanimelist.net/profile/oscoDOTblog">
              <b>osco's MAL</b>
            </Link>
            <br />
            <br />
            currently updating this page...
          </center>
        </section>
        <section className={utilStyles.headingMd}>
          <h2>{pageName}</h2>
          <div>
            {reviews.map((review, index) => (
              <div key={index}>
                <h3
                  onClick={() => toggleReview(index)}
                  style={{
                    cursor: "pointer",
                    backgroundColor: getBackgroundColorByRating(review.rating),
                    color: "black",
                    padding: "10px",
                    borderRadius: "5px",
                  }}
                >
                  {expandedIndex === index ? "▼" : "►"} {review.title} <small>({review.date})</small>
                </h3>
                {expandedIndex === index && (
                  <p>
                    {review.info} <br />
                    <strong>Rating: {review.rating} out of 10</strong>
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </Layout>
    </div>
  );
};

export default Anime;
