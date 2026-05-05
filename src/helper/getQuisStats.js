  const getQuizStats = (key) => {
    const score = Number(localStorage.getItem(`${key}Quiz_score`)) || 0;
    const total = Number(localStorage.getItem(`${key}Quiz_total`)) || 0;
    const best = Number(localStorage.getItem(`${key}Quiz_bestStreak`)) || 0;

    const accuracy = total === 0 ? 0 : Math.round((score / total) * 100);

    return { score, total, best, accuracy };
  };

  export default getQuizStats