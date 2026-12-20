function QuestActivePage({
  selectedQuest,
  conditions,
  onClear,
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
    <div className="page quest-active-page">
      <div className="condition-step">
        QUEST IN PROGRESS
      </div>

      <h1 className="page-title">
        QUEST進行中！
      </h1>

      <p className="page-subtitle">
        いつもと違う冒険を楽しもう。
      </p>

      <div className="active-quest-card">
        <div className="candidate-number">
          CURRENT QUEST
        </div>

        <h2 className="candidate-name">
          {selectedQuest.name}
        </h2>

        <p className="candidate-address">
          {selectedQuest.address}
        </p>

        <div className="info-row">
          <span className="info-label">
            開始日時
          </span>

          <span className="info-value">
            {formatDateTime(
              conditions.dateTime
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

      <div className="active-message">
        <div className="active-flag">
          ⚑
        </div>

        <p>
          冒険が終わったら、
          <br />
          QUESTをクリアしよう！
        </p>
      </div>

      <div className="condition-bottom">
        <button
          className="primary-button"
          onClick={onClear}
        >
          QUESTを達成した！ →
        </button>
      </div>
    </div>
  );
}

export default QuestActivePage;