// 	Fetches 10 multiple-choice questions from Open 
// Trivia DB based on difficulty, decodes the responses, 
// randomizes answer choices, handles API errors, and 
// returns the processed questions.


const baseURL = `https://opentdb.com/api.php?amount=10&type=multiple&encode=url3986`

