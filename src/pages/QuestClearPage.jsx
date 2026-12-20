import { useState } from "react";

function QuestClearPage({
  selectedQuest,
  onHome,
}) {
  const [rating, setRating] = useState(0);

  if (!selectedQuest) {
    return (
      <div className="page">
        <h1 className="page-title">
          QUEST情報がありません
        </h1>
      </div>
    );
  }

  return (
    <div className="page quest-clear-page">
      <div className="clear-icon">
        ⚑
      </div>

      <div className="condition-step">
        QUEST COMPLETE
      </div>

      <h1 className="clear-title">
        QUEST CLEAR!
      </h1>

      <p className="page-subtitle">
        新しい冒険、おつかれさま！
      </p>

      <div className="clear-quest-card">
        <div className="candidate-number">
          COMPLETED QUEST
        </div>

        <h2 className="candidate-name">
          {selectedQuest.name}
        </h2>

        <p className="candidate-address">
          {selectedQuest.address}
        </p>
      </div>

      <div className="clear-rating-card">
        <h2 className="section-title">
          今回のQUESTはどうだった？
        </h2>

        <div className="star-rating">
          {[1, 2, 3, 4, 5].map(
            (star) => (
              <button
                key={star}
                className={
                  star <= rating
                    ? "star-button selected"
                    : "star-button"
                }
                onClick={() =>
                  setRating(star)
                }
              >
                ★
              </button>
            )
          )}
        </div>

        {rating > 0 && (
          <p className="rating-message">
            {rating} / 5
          </p>
        )}
      </div>

      <div className="exp-card">
        <span className="exp-label">
          GET EXP
        </span>

        <div className="exp-value">
          +100
        </div>

        <p>
          新しい経験をひとつ獲得しました！
        </p>
      </div>

      <div className="condition-bottom">
        <button
          className="primary-button"
          onClick={onHome}
          disabled={rating === 0}
        >
          {rating === 0
            ? "満足度を選んでください"
            : "ホームへ戻る"}
        </button>
      </div>
    </div>
  );
}

export default QuestClearPage;