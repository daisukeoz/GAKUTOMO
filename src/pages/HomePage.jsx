import PrimaryButton from "../components/PrimaryButton";
import groupData from "../data/group.json";

function HomePage({ onNext, exp }) {
  return (
    <div className="page">
      <div className="brand">
        <div className="brand-icon">⚑</div>

        <div>
          ADVENTURE
          <br />
          QUEST
        </div>
      </div>

      <div className="hero-card">
        <span className="hero-label">
          TODAY'S QUEST
        </span>

        <h1 className="hero-title">
          いつもと違う
          <br />
          冒険をしよう。
        </h1>

        <p className="hero-description">
          迷っている時間を、
          新しい経験に変えよう。
        </p>
      </div>

      <h2 className="section-title">
        今日のメンバー
      </h2>

      <div className="member-card">
        <div className="member-list">
          {groupData.members.map((member) => (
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
          ))}
        </div>
      </div>

      <h2 className="section-title">
        いつもの遊び
      </h2>

      <div className="member-card">
        <div className="info-row">
          <span className="info-label">
            よく行く場所
          </span>

          <span className="info-value">
            {groupData.usualPlaces
              .map((place) => place.name)
              .join("・")}
          </span>
        </div>

        <div className="info-row">
          <span className="info-label">
            よくする遊び
          </span>

          <span className="info-value">
            {groupData.usualActivities
              .map((activity) => activity.name)
              .join("・")}
          </span>
        </div>
      </div>

          <h2 className="section-title">
        冒険の記録
      </h2>

      <div className="member-card">
        <div className="info-row">
          <span className="info-label">
            獲得経験値
          </span>

          <span className="info-value">
            {exp} EXP
          </span>
        </div>
      </div>

      <div className="bottom-action">
        <PrimaryButton onClick={onNext}>
          QUESTを始める →
        </PrimaryButton>
      </div>  
    </div>
  );
}

export default HomePage;