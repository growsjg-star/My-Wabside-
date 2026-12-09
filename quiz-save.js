/* quiz-save.js
   Prottek quiz page-e (physical-ed.html, politicaleconomy.html, understanding-india.html, education.html)
   <head> ba </body>-er age eivabe add koro (ei order-i dorkar):

     <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.110.1/dist/umd/supabase.js"></script>
     <script src="quiz-save.js"></script>

   Quiz shesh hole ekbar call koro:

     addQuizAttempt({
       subject: 'Physical Education',
       category: 'physical',        // physical | political | india | education
       score: 85,                   // percent (0-100)
       totalQuestions: 10,
       correct: 8,                  // optional
       timeTaken: 240               // optional, seconds
     });
   Login thakle Supabase-e user-er nijer account-e save hoy, na thakle ei device-e (localStorage). */
(function () {
  const SUPABASE_URL = 'https://ftkpmxgmlcqngvacvghh.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_SYP9MBqlQKOnh6ha6RksSQ_17vdEMgv';   // index.html er moto same key

  let sb = null;
  if (/^(sb_publishable_|eyJ)/.test(SUPABASE_KEY) && window.supabase) {
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  }

  window.addQuizAttempt = async function (q) {
    const score = Math.max(0, Math.min(100, Math.round(Number(q.score) || 0)));
    if (sb) {
      try {
        const { data } = await sb.auth.getSession();
        if (data.session) {
          const { error } = await sb.from('quiz_attempts').insert({
            subject: q.subject,
            category: q.category,
            score: score,
            total_questions: q.totalQuestions || 0,
            correct: q.correct == null ? null : q.correct,
            time_taken: q.timeTaken == null ? null : q.timeTaken
          });
          if (!error) return { saved: 'cloud' };
          console.warn('quiz save failed, falling back to local:', error.message);
        }
      } catch (e) { console.warn(e); }
    }
    const h = JSON.parse(localStorage.getItem('quizHistory') || '[]');
    h.unshift(Object.assign({}, q, { score: score, id: Date.now(), date: new Date().toLocaleString() }));
    localStorage.setItem('quizHistory', JSON.stringify(h));
    return { saved: 'local' };
  };
})();
