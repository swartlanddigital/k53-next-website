import { asset, GooglePlayButton } from "../components";
import styles from "./walkthrough.module.css";

export function AndroidWalkthrough() {
  return (
    <section className={styles.section} aria-labelledby="android-study-heading">
      <div className="shell">
        <div className={styles.heading}>
          <span className="eyebrow">Inside K53 Next on Android</span>
          <h2 id="android-study-heading">Find your next study topic.</h2>
          <p>Take a nine-question Study Check, then practise the topic your result suggests. Use flashcards when you want to test what you can recall on your own.</p>
        </div>
        <div className={styles.examples}>
          <figure className={styles.example}>
            <figcaption>
              <h3>Read your score by topic</h3>
              <p>Answer three questions each on road rules, road signs and vehicle controls. Tap the suggested topic to start a practice set.</p>
            </figcaption>
            <div className={styles.capture}>
              <img src={asset("/app-screens/android-study-check-result.webp")} alt="Study Check example with 1 out of 3 for Road Rules, 1 out of 3 for Road Signs and 2 out of 3 for Vehicle Controls. The next button says Practise Road Rules." width={852} height={718} loading="lazy" decoding="async"/>
            </div>
          </figure>
          <figure className={styles.example}>
            <figcaption>
              <h3>Recall it before you reveal it</h3>
              <p>Open Flashcards in Practice. Pick a topic, say your answer, then tap Reveal answer to check it.</p>
            </figcaption>
            <div className={styles.capture}>
              <img src={asset("/app-screens/android-flashcard.webp")} alt="Road Signs flashcard showing a traffic officer with one arm outstretched and a Reveal answer button below the question." width={862} height={860} loading="lazy" decoding="async"/>
            </div>
          </figure>
        </div>
        <div className={styles.action}><GooglePlayButton/></div>
      </div>
    </section>
  );
}
