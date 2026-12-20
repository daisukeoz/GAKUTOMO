import { useEffect, useState } from "react";
import { searchPlaces } from "../services/placesService";
import { recommendPlaces } from "../services/recommendationService";
import PrimaryButton from "../components/PrimaryButton";
import groupData from "../data/group.json";
import demoVotes from "../data/demoVotes.json";

function CandidateVotePage({
  conditions,
  candidates,
  setCandidates,
  userVotes,
  setUserVotes,
  setVoteResults,
  setSelectedQuest,
  onNext,
  onBack,
}) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const voteOptions = [
  {
    label: "🔥 行きたい",
    value: 2,
  },
  {
    label: "○ あり",
    value: 1,
  },
  {
    label: "× なし",
    value: 0,
  },
];

const handleVote = (placeId, value) => {
  setUserVotes((prev) => ({
    ...prev,
    [placeId]: value,
  }));
};

const allVoted =
  candidates.length === 3 &&
  candidates.every(
    (place) =>
      userVotes[place.id] !== undefined
  );

const handleSubmitVotes = () => {
  const results = candidates.map(
    (place, index) => {
      const demoVote = demoVotes.find(
        (item) =>
          item.candidateIndex === index
      );

      const daichanVote =
        userVotes[place.id] ?? 0;

      const yukuVote =
        demoVote?.yuku ?? 0;

      const saitoVote =
        demoVote?.saito ?? 0;

      const total =
        daichanVote +
        yukuVote +
        saitoVote;

      return {
        place,
        votes: {
          yuku: yukuVote,
          saito: saitoVote,
          daichan: daichanVote,
        },
        total,
        candidateIndex: index,
      };
    }
  );

  const sortedResults = [...results].sort(
    (a, b) => {
      if (b.total !== a.total) {
        return b.total - a.total;
      }

      return (
        a.candidateIndex -
        b.candidateIndex
      );
    }
  );

  setVoteResults(results);
  setSelectedQuest(sortedResults[0].place);

  onNext();
};




  useEffect(() => {
    async function loadPlaces() {
      try {
        setLoading(true);
        setError("");

        const places =
  await searchPlaces(conditions);

const recommendation =
  await recommendPlaces({
    conditions,
    groupProfile: groupData,
    places,
  });

if (
  !Array.isArray(recommendation.places) ||
  recommendation.places.length !== 3
) {
  throw new Error("候補施設を3件取得できませんでした。");
}

setCandidates(recommendation.places);


      } catch (err) {
        console.error(err);
        setError(
          "候補の取得に失敗しました。"
        );
      } finally {
        setLoading(false);
      }
    }

    loadPlaces();
  }, [conditions, setCandidates]);

  if (loading) {
    return (
      <div className="page">
        <h1 className="page-title">
          QUESTを探しています...
        </h1>

        <p className="page-subtitle">
          3人に合いそうな場所を探しています。
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <h1 className="page-title">
          エラー
        </h1>

        <p>{error}</p>

        <button
          className="back-button"
          onClick={onBack}
        >
          ←
        </button>
      </div>
    );
  }

  return (
    <div className="page">
      <button
        className="back-button"
        onClick={onBack}
      >
        ←
      </button>

      <div className="condition-step">
        QUEST CANDIDATES
      </div>

      <h1 className="page-title">
        こんなのはどう？
      </h1>

      <p className="page-subtitle">
        条件から見つけた候補です。
      </p>

      <div className="candidate-list">
        {candidates
          .slice(0, 3)
          .map((place, index) => (
            <div
              className="candidate-card"
              key={place.id}
            >
              <div className="candidate-number">
                QUEST {index + 1}
              </div>

              <h2 className="candidate-name">
                {place.name}
              </h2>

              <p className="candidate-address">
                {place.address}
              </p>

              {place.rating && (
                <div className="candidate-rating">
                  ★ {place.rating}
                </div>
              )}

              {place.recommendationReason && (
                <div className="recommendation-reason">
                    <strong>AI PICK</strong>

                    <p>
                    {place.recommendationReason}
                    </p>
                </div>
              )}

              {place.googleMapsUri && (
                <a
                  className="maps-link"
                  href={place.googleMapsUri}
                  target="_blank"
                  rel="noreferrer"
                >
                  Google Mapsで見る
                </a>
              )}

            <div className="vote-preview">
  {voteOptions.map((option) => (
    <button
      key={option.value}
      className={
        userVotes[place.id] === option.value
          ? "vote-selected"
          : ""
      }
      onClick={() =>
        handleVote(place.id, option.value)
      }
    >
      {option.label}
    </button>
  ))}
             </div>  


            </div>
          ))}
      </div>

      <div className="condition-bottom">
        <PrimaryButton
  onClick={handleSubmitVotes}
  disabled={!allVoted}
>
  {allVoted
    ? "投票する →"
    : "3つすべてに回答してください"}
</PrimaryButton>
      </div>
    </div>
  );
}

export default CandidateVotePage;