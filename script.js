const questions = [
	{
		question: 'What is 2 + 2?',
		answers: ['3', '4', '5', '6'],
		correct: '4'
	},
	{
		question: 'What is 4 × 2?',
		answers: ['2', '4', '8', '6'],
		correct: '8'
	},
	{
		question: 'What is 2 + 2 × 4?',
		answers: ['2', '5', '10', '8'],
		correct: '10'
	},
	{
		question: 'What is 2 ÷ 2?',
		answers: ['2', '1', '4', '6'],
		correct: '1'
	},
	{
		question: 'What is 1 ÷ 2?',
		answers: ['0.5', '2', '1', '4'],
		correct: '0.5'
	},
];
const feedbackBtn = document.getElementById('feedback');
const questionNum = document.getElementById('question_number');
const questionText = document.getElementById('question_text');
const answersCont = document.getElementById('answers');

let currentQuestion = -1;
let score = 0;

function showQuestion() {
    questionNum.textContent = `Question ${currentQuestion + 1}/${questions.length}`;
    questionText.textContent = questions[currentQuestion].question;

    answersCont.innerHTML = '';

    questions[currentQuestion].answers.forEach(answer => {
        answersCont.innerHTML += `
            <label>
                <input type="radio" name="answer" value="${answer}">
                ${answer}
            </label><br>
        `;
    });
}
feedbackBtn.addEventListener('click', () => {
	if(feedbackBtn.textContent.trim() === 'Start Quiz'){
		feedbackBtn.textContent = 'Next';
	    currentQuestion++;
		showQuestion();
	}else if(feedbackBtn.textContent.trim() === 'Restart'){
		location.reload();
	}else{
		const selectedAnswer = document.querySelector('input[name="answer"]:checked');
		if(currentQuestion < questions.length - 1){
			if(!selectedAnswer){
				if (!document.querySelector('.message')){
					const messageContainer = document.createElement('div');
					messageContainer.classList.add('message');
					messageContainer.textContent = 'Please choose an answer';
					feedbackBtn.parentElement.appendChild(messageContainer);
				}
    			return;
			}else{
				if(document.querySelector('.message')){
					document.querySelector('.message').remove();
				}
				currentQuestion++;
				showQuestion();
		        if (currentQuestion === questions.length - 1){
		        	feedbackBtn.textContent = 'Finish';
		        }
		        if(selectedAnswer.value === questions[currentQuestion-1].correct){
					score++;
				}
			}
	    }else{
	    	if(!selectedAnswer){
	    		return;
			}
	    	if(selectedAnswer.value === questions[currentQuestion].correct){
				score++;
			}
	    	const percent = Math.round(score / questions.length * 100);
	        questionNum.textContent = 'Quiz Finished!';
	        questionText.textContent = `Your score is ${score}/${questions.length} (${percent}%)`;
	        answersCont.innerHTML = '';
	        feedbackBtn.textContent = 'Restart';
	    }
	}

});
