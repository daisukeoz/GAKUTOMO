import { useState } from "react";
import "./App.css";

import HomePage from "./pages/HomePage";
import ConditionPage from "./pages/ConditionPage";
import CandidateVotePage from "./pages/CandidateVotePage";
import DecisionPage from "./pages/DecisionPage";
import QuestAcceptPage from "./pages/QuestAcceptPage";
import QuestClearPage from "./pages/QuestClearPage";
import QuestActivePage from "./pages/QuestActivePage";

function App() {
  const [currentPage, setCurrentPage] =
    useState("home");

  const [conditions, setConditions] =
    useState({
      dateTime: "2026-12-20T13:00",
      startLocation: "梅田駅",
      budget: "3000",
      duration: "halfDay",
      mood: "active",
      adventureLevel: 3,
    });

  const [candidates, setCandidates] =
     useState([]);
  
  const [userVotes, setUserVotes] = useState({});

  const [voteResults, setVoteResults] =
  useState([]);

  const [selectedQuest, setSelectedQuest] =
  useState(null);

  const [exp, setExp] = useState(0);

  return (
    <div className="app">
      <div className="phone-container">
        {currentPage === "home" && (
          <HomePage
            exp={exp}
            onNext={() =>
              setCurrentPage("condition")
            }
          />
        )}

        {currentPage === "condition" && (
          <ConditionPage
            conditions={conditions}
            setConditions={setConditions}
            onNext={() =>
              setCurrentPage("candidate")
            }
            onBack={() =>
              setCurrentPage("home")
            }
          />
        )}

        {currentPage === "candidate" && (
         <CandidateVotePage
           conditions={conditions}
           candidates={candidates}
           setCandidates={setCandidates}
           userVotes={userVotes}
           setUserVotes={setUserVotes}
           setVoteResults={setVoteResults}
           setSelectedQuest={setSelectedQuest}
           onNext={() =>
             setCurrentPage("decision")
           }
           onBack={() =>
             setCurrentPage("condition")
           }
         />
         )}

        {currentPage === "decision" && (
  <DecisionPage
    selectedQuest={selectedQuest}
    voteResults={voteResults}
    onNext={() =>
      setCurrentPage("accept")
    }
    onBack={() =>
      setCurrentPage("candidate")
    }
  />
)}

        {currentPage === "accept" && (
          <QuestAcceptPage
            conditions={conditions}
            selectedQuest={selectedQuest}
            onNext={() =>
              setCurrentPage("active")
            }
          />
        )}

        {currentPage === "active" && (
          <QuestActivePage
            selectedQuest={selectedQuest}
            conditions={conditions}
            onClear={() =>
              setCurrentPage("clear")
            }
          />
        )}



        {currentPage === "clear" && (
          <QuestClearPage
            selectedQuest={selectedQuest}
            onHome={() =>{
              setExp((prevExp) => prevExp + 100);
              setCurrentPage("home")
            }}
          />
        )}
      </div>
    </div>
  );
}

export default App;