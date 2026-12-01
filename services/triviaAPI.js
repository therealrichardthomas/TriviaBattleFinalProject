// 	Fetches 10 multiple-choice questions from Open 
// Trivia DB based on difficulty, decodes the responses, 
// randomizes answer choices, handles API errors, and 
// returns the processed questions.


const baseURL = `https://opentdb.com/api.php?amount=10&type=multiple&encode=url3986`

const difficulties = new Set(['easy', 'medium', 'hard']);
const messages = {
    1: 'Not enough trivia questions are available. Try another difficulty.',
    2: 'The trivia request was invalid.',
    3: 'The trivia session token was not found.',
    4: 'The trivia session token has expired.',
    5: 'Please wait at least five seconds before starting another game.'
};

function shuffle(answers) {
    for (let i = answers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [answers[i], answers[j]] = [answers[j], answers[i]];
    }
    return answers;
}

async function getQuestions(difficulty) {
    if (!difficulties.has(difficulty)) {
        throw new Error('Choose easy, medium, or hard difficulty.');
    }
    let response;
    try {
        response = await fetch(`${baseURL}&difficulty=${difficulty}`, {
            signal: AbortSignal.timeout(10000)
        });
    } catch (error) {
        throw new Error('Unable to reach the trivia service. Please try again.');
    }
    if (response.status === 429) throw new Error(messages[5]);
    if (!response.ok) throw new Error('The trivia service is unavailable. Please try again.');

    let data;
    try {
        data = await response.json();
    } catch (error) {
        throw new Error('The trivia service returned an invalid response.');
    }
    if (!data || typeof data !== 'object') throw new Error('Invalid trivia response.');
    if (data.response_code !== 0) {
        throw new Error(messages[data.response_code] || 'Unable to retrieve trivia questions.');
    }
    if (!Array.isArray(data.results) || data.results.length !== 10) {
        throw new Error('The trivia service did not return 10 questions. Please try again.');
    }
    try {
        return data.results.map(item => {
            if (typeof item.question !== 'string' || typeof item.correct_answer !== 'string' ||
                !Array.isArray(item.incorrect_answers) || item.incorrect_answers.length !== 3 ||
                !item.incorrect_answers.every(answer => typeof answer === 'string')) {
                throw new Error('Invalid question');
            }
            const correctAnswer = decodeURIComponent(item.correct_answer);
            const answers = shuffle([correctAnswer, ...item.incorrect_answers.map(answer => decodeURIComponent(answer))]);
            if (new Set(answers).size !== 4) throw new Error('Duplicate answers');
            return { question: decodeURIComponent(item.question), correctAnswer, answers };
        });
    } catch (error) {
        throw new Error('The trivia service returned malformed questions. Please try again.');
    }
}

module.exports = { getQuestions };