function DecisionPage({
  selectedQuest,
  voteResults,
  onNext,
  onBack,
}) {
  if (!selectedQuest) {
    return (
      <div className="page">
        <h1>QUESTがありません</h1>

        <button onClick={onBack}>
          戻る
        </button>
      </div>
    );
  }

  const selectedResult =
    voteResults.find(
      (result) =>
        result.place.id ===
        selectedQuest.id
    );

  const voteLabels = {
    2: "🔥 行きたい",
    1: "○ あり",
    0: "× なし",
  };

  return (
    <div className="page">
      <button
        className="back-button"
        onClick={onBack}
      >
        ←
      </button>

      <div className="condition-step">
        QUEST DECIDED
      </div>

      <h1 className="page-title">
        今回のおすすめQUEST
      </h1>

      <p className="page-subtitle">
        3人の投票結果から、
        このQUESTがおすすめです！
      </p>

      <div className="candidate-card">
        <div className="candidate-number">
          SELECTED QUEST
        </div>

        <h2 className="candidate-name">
          {selectedQuest.name}
        </h2>

        <p className="candidate-address">
          {selectedQuest.address}
        </p>

        {selectedQuest.rating && (
          <div className="candidate-rating">
            ★ {selectedQuest.rating}
          </div>
        )}

        {selectedQuest.recommendationReason && (
          <div className="recommendation-reason">
            <strong>AI PICK</strong>

            <p>
              {
                selectedQuest.recommendationReason
              }
            </p>
          </div>
        )}

        {selectedResult && (
          <div className="vote-result-box">
            <div className="vote-result-title">
              投票結果
            </div>

            <div className="vote-result-row">
              <span>ゆーく</span>
              <span>
                {
                  voteLabels[
                    selectedResult.votes.yuku
                  ]
                }
              </span>
            </div>

            <div className="vote-result-row">
              <span>さいと</span>
              <span>
                {
                  voteLabels[
                    selectedResult.votes.saito
                  ]
                }
              </span>
            </div>

            <div className="vote-result-row">
              <span>だいちゃん</span>
              <span>
                {
                  voteLabels[
                    selectedResult.votes
                      .daichan
                  ]
                }
              </span>
            </div>

            <div className="vote-total">
              合計 {selectedResult.total} 点
            </div>
          </div>
        )}
      </div>

      <div className="condition-bottom">
        <button
          className="primary-button"
          onClick={onNext}
        >
          このQUESTに決定！
        </button>
      </div>
    </div>
  );
}

export default DecisionPage;