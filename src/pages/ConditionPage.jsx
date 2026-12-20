import PrimaryButton from "../components/PrimaryButton";

function ConditionPage({
  conditions,
  setConditions,
  onNext,
  onBack,
}) {
  const updateCondition = (key, value) => {
    setConditions((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div className="page">
      <button
        className="back-button"
        onClick={onBack}
      >
        ←
      </button>

      <div className="condition-header">
        <div className="condition-step">
          QUEST SETTING
        </div>

        <h1 className="page-title">
          どんな冒険にする？
        </h1>

        <p className="page-subtitle">
          条件を選んで、
          今日の3人にぴったりな冒険を探そう。
        </p>
      </div>

      {/* 日時 */}
      <div className="condition-card">
        <div className="condition-title">
          <span className="condition-icon">
            📅
          </span>

          <div>
            <div className="condition-label">
              日時
            </div>
            <div className="condition-help">
              遊ぶ日は決まっている前提
            </div>
          </div>
        </div>

        <input
          className="condition-input"
          type="datetime-local"
          value={conditions.dateTime}
          onChange={(e) =>
            updateCondition(
              "dateTime",
              e.target.value
            )
          }
        />
      </div>

      {/* 出発地点 */}
      <div className="condition-card">
        <div className="condition-title">
          <span className="condition-icon">
            📍
          </span>

          <div>
            <div className="condition-label">
              どこから？
            </div>
            <div className="condition-help">
              遊び始める場所を入力
            </div>
          </div>
        </div>

        <input
          className="condition-input"
          type="text"
          placeholder="例：梅田駅"
          value={conditions.startLocation}
          onChange={(e) =>
            updateCondition(
              "startLocation",
              e.target.value
            )
          }
        />
      </div>

      {/* 予算 */}
      <div className="condition-card">
        <div className="condition-title">
          <span className="condition-icon">
            💰
          </span>

          <div>
            <div className="condition-label">
              予算は？
            </div>
            <div className="condition-help">
              1人あたりの目安
            </div>
          </div>
        </div>

        <div className="choice-grid">
          {[
            {
              label: "〜1,000円",
              value: "1000",
            },
            {
              label: "〜3,000円",
              value: "3000",
            },
            {
              label: "〜5,000円",
              value: "5000",
            },
            {
              label: "気にしない",
              value: "any",
            },
          ].map((option) => (
            <button
              key={option.value}
              className={`choice-button ${
                conditions.budget ===
                option.value
                  ? "selected"
                  : ""
              }`}
              onClick={() =>
                updateCondition(
                  "budget",
                  option.value
                )
              }
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* 時間 */}
      <div className="condition-card">
        <div className="condition-title">
          <span className="condition-icon">
            🕒
          </span>

          <div>
            <div className="condition-label">
              どれくらい遊べる？
            </div>
            <div className="condition-help">
              使える時間
            </div>
          </div>
        </div>

        <div className="choice-grid three">
          {[
            {
              label: "1〜2時間",
              value: "short",
            },
            {
              label: "半日",
              value: "halfDay",
            },
            {
              label: "1日",
              value: "fullDay",
            },
          ].map((option) => (
            <button
              key={option.value}
              className={`choice-button ${
                conditions.duration ===
                option.value
                  ? "selected"
                  : ""
              }`}
              onClick={() =>
                updateCondition(
                  "duration",
                  option.value
                )
              }
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* 気分 */}
      <div className="condition-card">
        <div className="condition-title">
          <span className="condition-icon">
            ✨
          </span>

          <div>
            <div className="condition-label">
              今日の気分は？
            </div>
            <div className="condition-help">
              一番近いものを1つ
            </div>
          </div>
        </div>

        <div className="mood-grid">
          {[
            {
              icon: "🍴",
              label: "食べたい",
              value: "food",
            },
            {
              icon: "🏃",
              label: "体を動かす",
              value: "active",
            },
            {
              icon: "☕",
              label: "ゆっくり",
              value: "relax",
            },
            {
              icon: "🎨",
              label: "新しい体験",
              value: "experience",
            },
            {
              icon: "🎲",
              label: "おまかせ",
              value: "random",
            },
          ].map((option) => (
            <button
              key={option.value}
              className={`mood-button ${
                conditions.mood ===
                option.value
                  ? "selected"
                  : ""
              }`}
              onClick={() =>
                updateCondition(
                  "mood",
                  option.value
                )
              }
            >
              <span className="mood-icon">
                {option.icon}
              </span>

              <span>{option.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 冒険度 */}
      <div className="condition-card">
        <div className="condition-title">
          <span className="condition-icon">
            ⛰️
          </span>

          <div>
            <div className="condition-label">
              どれくらい冒険する？
            </div>
            <div className="condition-help">
              普段との違い
            </div>
          </div>
        </div>

        <div className="adventure-grid">
          {[
            {
              level: 1,
              stars: "★",
              text: "ちょっと違う",
            },
            {
              level: 2,
              stars: "★★",
              text: "新しい",
            },
            {
              level: 3,
              stars: "★★★",
              text: "かなり冒険",
            },
          ].map((option) => (
            <button
              key={option.level}
              className={`adventure-button ${
                conditions.adventureLevel ===
                option.level
                  ? "selected"
                  : ""
              }`}
              onClick={() =>
                updateCondition(
                  "adventureLevel",
                  option.level
                )
              }
            >
              <span className="adventure-stars">
                {option.stars}
              </span>

              <span className="adventure-text">
                {option.text}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="condition-bottom">
        <PrimaryButton onClick={onNext}>
          この条件で探す →
        </PrimaryButton>
      </div>
    </div>
  );
}

export default ConditionPage;