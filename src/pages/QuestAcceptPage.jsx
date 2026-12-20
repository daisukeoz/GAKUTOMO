import groupData from "../data/group.json";

function QuestAcceptPage({
  conditions,
  selectedQuest,
  onNext,
}) {
  const formatDateTime = (dateTime) => {
    const date = new Date(dateTime);

    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hour = String(
      date.getHours()
    ).padStart(2, "0");

    const minute = String(
      date.getMinutes()
    ).padStart(2, "0");

    return `${month}月${day}日 ${hour}:${minute}`;
  };

  const getDurationLabel = (duration) => {
    const labels = {
      short: "1〜2時間",
      halfDay: "半日",
      fullDay: "1日",
    };

    return labels[duration] || "";
  };

  if (!selectedQuest) {
    return (
      <div className="page">
        <h1 className="page-title">
          QUESTが選択されていません
        </h1>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="condition-step">
        QUEST ACCEPT
      </div>

      <h1 className="page-title">
        QUEST ACCEPT!
      </h1>

      <p className="page-subtitle">
        今日の冒険が決まりました。
      </p>

      <div className="candidate-card">
        <div className="candidate-number">
          TODAY'S QUEST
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
      </div>

      <h2 className="section-title">
        QUEST情報
      </h2>

      <div className="member-card">
        <div className="info-row">
          <span className="info-label">
            日時
          </span>

          <span className="info-value">
            {formatDateTime(
              conditions.dateTime
            )}
          </span>
        </div>

        <div className="info-row">
          <span className="info-label">
            遊べる時間
          </span>

          <span className="info-value">
            {getDurationLabel(
              conditions.duration
            )}
          </span>
        </div>

        <div className="info-row">
          <span className="info-label">
            出発地点
          </span>

          <span className="info-value">
            {conditions.startLocation}
          </span>
        </div>
      </div>

      <h2 className="section-title">
        参加メンバー
      </h2>

      <div className="member-card">
        <div className="member-list">
          {groupData.members.map(
            (member) => (
              <div
                className="member"
                key={member.id}
              >
                <div className="member-avatar">
                  {member.name.charAt(0)}
                </div>

                <div className="member-name">
                  {member.name}
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {selectedQuest.googleMapsUri && (
        <a
          className="quest-maps-button"
          href={selectedQuest.googleMapsUri}
          target="_blank"
          rel="noreferrer"
        >
          Google Mapsで場所を見る
        </a>
      )}

      <div className="condition-bottom">
        <button
          className="primary-button"
          onClick={onNext}
        >
          QUEST開始！
        </button>
      </div>
    </div>
  );
}

export default QuestAcceptPage;