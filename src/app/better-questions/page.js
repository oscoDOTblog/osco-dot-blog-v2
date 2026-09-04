"use client";

import React, { useCallback, useMemo, useState } from "react";
import Layout from "@/components/layout";
import utilStyles from "@/styles/utils.module.css";
import styles from "@/styles/betterQuestions.module.css";
import questionData from "@/data/better-questions.json";

const pageTitle = "Better Questions";

const decks = {
  generic: { label: "General", questions: questionData.generic },
  deep: { label: "Deep conversation", questions: questionData.deep },
  dancer: { label: "Dancer", questions: questionData.dancer },
};

function randomIndexExcluding(length, exclude) {
  if (length <= 1) return 0;
  let next = exclude;
  while (next === exclude) {
    next = Math.floor(Math.random() * length);
  }
  return next;
}

export default function BetterQuestionsPage() {
  const [deck, setDeck] = useState("generic");
  const [cardIndex, setCardIndex] = useState(() =>
    Math.floor(Math.random() * decks.generic.questions.length),
  );
  const [showCommon, setShowCommon] = useState(false);
  const [tableOpen, setTableOpen] = useState(false);

  const pairs = decks[deck].questions;
  const pair = pairs[cardIndex] ?? pairs[0];

  const deckLabel = useMemo(
    () => `${decks[deck].label} questions`,
    [deck],
  );

  const newQuestion = useCallback(() => {
    setCardIndex((prev) => randomIndexExcluding(pairs.length, prev));
    setShowCommon(false);
  }, [pairs.length]);

  const switchDeck = useCallback(
    (nextDeck) => {
      const list = decks[nextDeck].questions;
      setDeck(nextDeck);
      setCardIndex(Math.floor(Math.random() * list.length));
      setShowCommon(false);
    },
    [],
  );

  const toggleCard = useCallback(() => {
    setShowCommon((v) => !v);
  }, []);

  const onCardKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCard();
      }
    },
    [toggleCard],
  );

  const tableId = "better-questions-table";

  return (
    <div>
      <Layout>
        <section className={`${utilStyles.headingMd} ${styles.page}`}>
          <h1 className={utilStyles.headingXl}>{pageTitle}</h1>

          <div className={styles.cardWrap}>
            <div
              className={styles.cardPerspective}
              role="button"
              tabIndex={0}
              onClick={toggleCard}
              onKeyDown={onCardKeyDown}
              aria-expanded={showCommon}
              aria-label={
                showCommon
                  ? "Showing common question. Tap to show the better question."
                  : "Showing better question. Tap to reveal the common question."
              }
            >
              <div
                className={`${styles.cardFlipInner} ${showCommon ? styles.cardFlipInnerFlipped : ""}`}
              >
                <div className={styles.face}>
                  <span className={styles.cardLabel}>
                    Better question{pair.category ? ` · ${pair.category}` : ""}
                  </span>
                  <p className={styles.cardText}>{pair.better}</p>
                  <p className={styles.hint}>Tap to reveal the common question</p>
                </div>
                <div className={`${styles.face} ${styles.faceBack}`}>
                  <span className={styles.cardLabel}>Common question</span>
                  <p className={styles.cardText}>{pair.common}</p>
                  <p className={styles.hint}>Tap to show the better question</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.deckToggle} role="group" aria-label="Question deck">
            {Object.entries(decks).map(([deckKey, deckInfo]) => (
              <button
                key={deckKey}
                type="button"
                className={`${styles.deckBtn} ${deck === deckKey ? styles.deckBtnActive : ""}`}
                onClick={() => switchDeck(deckKey)}
                aria-pressed={deck === deckKey}
              >
                {deckInfo.label}
              </button>
            ))}
          </div>

          <div className={styles.actions}>
            <button type="button" className={styles.actionBtn} onClick={newQuestion}>
              New question
            </button>
          </div>

          <div className={styles.tableSection}>
            <button
              type="button"
              className={styles.tableToggle}
              onClick={() => setTableOpen((o) => !o)}
              aria-expanded={tableOpen}
              aria-controls={tableId}
            >
              {tableOpen ? "Hide all questions" : "Show all questions (table)"}
            </button>
            {tableOpen && (
              <div className={styles.tableScroll}>
                <table className={styles.table} id={tableId} aria-labelledby="better-questions-table-heading">
                  <caption id="better-questions-table-heading">
                    All pairs — {deckLabel}
                  </caption>
                  <thead>
                    <tr>
                      {deck === "deep" && <th scope="col">Category</th>}
                      <th scope="col">Common</th>
                      <th scope="col">Better</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pairs.map((row, i) => (
                      <tr key={`${deck}-${i}`}>
                        {deck === "deep" && <td>{row.category}</td>}
                        <td>{row.common}</td>
                        <td>{row.better}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </Layout>
    </div>
  );
}
